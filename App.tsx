
import React, { useState, useRef, useEffect } from 'react';
import { Button } from './components/Button';
import { GeminiService } from './services/geminiService';
import { AppState, DesignStep, CatProfile, GeneratedResult } from './types';
import { DESIGN_PRESETS, LOADING_MESSAGES, CAT_BREEDS } from './constants';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<DesignStep>(DesignStep.PROFILE);
  const [profile, setProfile] = useState<CatProfile>({ name: '', weight: '', circumference: '', breed: '中华田园猫' });
  const [selectedPreset, setSelectedPreset] = useState(DESIGN_PRESETS[0]);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let interval: any;
    if (currentStep === DesignStep.GENERATING) {
      interval = setInterval(() => {
        setLoadingMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [currentStep]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMimeType(file.type);
    const reader = new FileReader();
    reader.onload = (event) => {
      setOriginalImage(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const startGeneration = async () => {
    if (!originalImage) return;
    setCurrentStep(DesignStep.GENERATING);
    setError(null);

    try {
      const base64Data = originalImage.split(',')[1];
      const gemini = GeminiService.getInstance();
      
      const customPrompt = `Professional pet fashion design task: 
      Redesign the neck area of this ${profile.breed} cat named ${profile.name || 'the cat'}. 
      The cat has a neck circumference of ${profile.circumference}cm and weighs ${profile.weight}kg.
      Apply a custom New Year scarf/bib following this aesthetic: ${selectedPreset.prompt}.
      Ensure the fit is anatomically correct for a ${profile.breed}. 
      The result must look like a high-quality professional studio photograph.`;

      const redesignedImageUrl = await gemini.designScarf(base64Data, customPrompt, mimeType);
      
      setResult({
        imageUrl: redesignedImageUrl,
        originalUrl: originalImage,
        profile: { ...profile },
        style: selectedPreset
      });
      setCurrentStep(DesignStep.RESULT);
    } catch (err) {
      console.error(err);
      setError('生成失败。请确保照片清晰且能看到猫咪的脖子。');
      setCurrentStep(DesignStep.UPLOAD);
    }
  };

  const renderStepIndicator = () => {
    const steps = ['体征', '款式', '照片', '制作', '结果'];
    return (
      <div className="w-full max-w-xl mb-10">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-[18px] left-0 w-full h-0.5 bg-gray-200 -z-10"></div>
          {steps.map((label, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-500 ${
                currentStep >= idx ? 'bg-red-600 text-white shadow-lg ring-4 ring-red-100' : 'bg-white text-gray-400 border-2 border-gray-100'
              }`}>
                {idx + 1}
              </div>
              <span className={`text-[10px] mt-2 font-bold uppercase tracking-wider ${currentStep >= idx ? 'text-red-600' : 'text-gray-400'}`}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4 bg-[#fdfaf8]">
      <header className="text-center mb-8">
        <div className="inline-block px-3 py-1 bg-red-100 text-red-600 rounded-full text-xs font-bold mb-3 tracking-widest uppercase">
          Designer Series 2026
        </div>
        <h1 className="text-3xl font-black text-gray-900 mb-1">YYDS·高定工作室</h1>
        <p className="text-gray-400 text-sm font-medium">捕捉主子的绝美新年瞬间</p>
      </header>

      {renderStepIndicator()}

      <main className="w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200/50 overflow-hidden border border-gray-50">
        <div className="min-h-[550px] flex flex-col">
          
          {/* Step 1: Profile */}
          {currentStep === DesignStep.PROFILE && (
            <div className="p-10 md:p-16 flex flex-col items-center animate-fadeIn">
              <div className="w-20 h-20 bg-orange-50 rounded-3xl flex items-center justify-center text-3xl mb-8 transform -rotate-6">🐱</div>
              <h2 className="text-2xl font-black text-gray-800 mb-2">定制您的专属尺寸</h2>
              <p className="text-gray-400 mb-10">精准的数据是高定设计的核心</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">喵呜芳名</label>
                  <input 
                    type="text" 
                    placeholder="请输入主子名字"
                    className="w-full p-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-red-400 focus:bg-white outline-none transition-all font-bold"
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">猫咪品种</label>
                  <select 
                    className="w-full p-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-red-400 focus:bg-white outline-none transition-all font-bold appearance-none"
                    value={profile.breed}
                    onChange={(e) => setProfile({...profile, breed: e.target.value})}
                  >
                    {CAT_BREEDS.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">体重 (KG)</label>
                  <input 
                    type="number" 
                    placeholder="4.0"
                    className="w-full p-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-red-400 focus:bg-white outline-none transition-all font-bold"
                    value={profile.weight}
                    onChange={(e) => setProfile({...profile, weight: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">脖围 (CM)</label>
                  <input 
                    type="number" 
                    placeholder="20"
                    className="w-full p-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-red-400 focus:bg-white outline-none transition-all font-bold"
                    value={profile.circumference}
                    onChange={(e) => setProfile({...profile, circumference: e.target.value})}
                  />
                </div>
              </div>
              <Button 
                className="mt-12 px-16 h-14"
                disabled={!profile.weight || !profile.circumference}
                onClick={() => setCurrentStep(DesignStep.STYLE)}
              >
                选取流行款式
              </Button>
            </div>
          )}

          {/* Step 2: Style Selection */}
          {currentStep === DesignStep.STYLE && (
            <div className="p-10 md:p-14 animate-fadeIn">
              <h2 className="text-2xl font-black text-gray-800 mb-2 text-center">选择流行趋势</h2>
              <p className="text-center text-gray-400 mb-10">基于社交媒体最火美学进行设计</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-10">
                {DESIGN_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => setSelectedPreset(preset)}
                    className={`relative text-left p-6 rounded-[2rem] border-2 transition-all group overflow-hidden ${
                      selectedPreset.id === preset.id 
                      ? 'border-red-500 bg-red-50/30' 
                      : 'border-gray-100 hover:border-red-200'
                    }`}
                  >
                    <div className="flex items-center gap-4 relative z-10">
                      <span className="text-4xl bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">{preset.icon}</span>
                      <div>
                        <span className="inline-block px-2 py-0.5 bg-white border border-gray-100 rounded text-[9px] font-black text-red-500 mb-1 uppercase tracking-tighter">{preset.tag}</span>
                        <h3 className="font-black text-gray-800 text-lg">{preset.name}</h3>
                        <p className="text-xs text-gray-400 mt-1 leading-relaxed">{preset.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex justify-center gap-4">
                <Button variant="ghost" onClick={() => setCurrentStep(DesignStep.PROFILE)}>返回修改</Button>
                <Button className="px-16" onClick={() => setCurrentStep(DesignStep.UPLOAD)}>去上传照片</Button>
              </div>
            </div>
          )}

          {/* Step 3: Upload */}
          {currentStep === DesignStep.UPLOAD && (
            <div className="p-10 md:p-14 flex flex-col items-center animate-fadeIn">
              <h2 className="text-2xl font-black text-gray-800 mb-2 text-center">上传您的原图</h2>
              <p className="text-center text-gray-400 mb-10">AI 将根据您的猫咪形态进行 1:1 还原设计</p>
              
              {!originalImage ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full aspect-video max-w-xl rounded-[3rem] border-4 border-dashed border-gray-100 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-all group"
                >
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-xl group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                  </div>
                  <p className="font-black text-gray-700">点击上传主子美照</p>
                </div>
              ) : (
                <div className="w-full max-w-xl relative">
                  <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group">
                    <img src={originalImage} alt="Original" className="w-full h-80 object-cover" />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <Button variant="danger" onClick={() => setOriginalImage(null)}>更换图片</Button>
                    </div>
                  </div>
                </div>
              )}
              {error && <p className="mt-4 text-red-500 font-bold text-sm">⚠️ {error}</p>}
              <div className="flex justify-center gap-4 mt-12">
                <Button variant="ghost" onClick={() => setCurrentStep(DesignStep.STYLE)}>上一步</Button>
                <Button className="px-16 h-14" disabled={!originalImage} onClick={startGeneration}>一键高定生成</Button>
              </div>
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
            </div>
          )}

          {/* Step 4: Generating */}
          {currentStep === DesignStep.GENERATING && (
            <div className="p-20 flex flex-col items-center justify-center min-h-[500px]">
              <div className="relative w-40 h-40 mb-10">
                <div className="absolute inset-0 border-[10px] border-red-50 rounded-full"></div>
                <div className="absolute inset-0 border-[10px] border-red-600 rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-5xl animate-bounce">🧵</div>
              </div>
              <h3 className="text-2xl font-black text-gray-800 mb-3">{LOADING_MESSAGES[loadingMsgIndex]}</h3>
              <p className="text-gray-400 font-medium">正在将社交媒体美学注入您的设计...</p>
            </div>
          )}

          {/* Step 5: Result */}
          {currentStep === DesignStep.RESULT && result && (
            <div className="p-6 md:p-12 animate-fadeIn">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-7 space-y-6">
                  <div className="relative rounded-[3.5rem] overflow-hidden shadow-2xl border-8 border-white group">
                    <img src={result.imageUrl} alt="Result" className="w-full aspect-square object-cover" />
                    <div className="absolute bottom-6 right-6 flex gap-2">
                       <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-2xl text-[10px] font-black text-red-600 shadow-xl border border-white">AI DESIGNED</div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col space-y-6">
                  <div className="bg-[#fff9f5] rounded-[2.5rem] p-8 border border-[#ffece0] flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                      <div className="bg-white px-4 py-1.5 rounded-full shadow-sm border border-orange-100 flex items-center gap-2">
                         <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                         <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Design Finalized</span>
                      </div>
                      <span className="text-2xl">📸</span>
                    </div>
                    
                    <h3 className="text-2xl font-black text-gray-900 mb-6">设计工单清单</h3>
                    
                    <div className="space-y-5 flex-1">
                      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-orange-50">
                        <span className="text-xl">🔖</span>
                        <div>
                          <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">专属模特</p>
                          <p className="text-sm font-black text-gray-800">{profile.name} · {profile.breed}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-orange-50">
                        <span className="text-xl">📏</span>
                        <div>
                          <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">模特尺寸</p>
                          <p className="text-sm font-black text-gray-800">脖围 {profile.circumference}cm · {profile.weight}kg</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-orange-50">
                        <span className="text-xl">{result.style.icon}</span>
                        <div>
                          <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">风格归属</p>
                          <p className="text-sm font-black text-gray-800">{result.style.name}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-10 pt-8 border-t border-orange-100">
                      <div className="flex gap-3">
                        <Button className="flex-1 rounded-2xl h-14" onClick={() => {
                          const link = document.createElement('a');
                          link.href = result.imageUrl;
                          link.download = `MeowStudio_${profile.name}_${result.style.id}.png`;
                          link.click();
                        }}>保存至相册</Button>
                        <button 
                          onClick={() => setCurrentStep(DesignStep.PROFILE)}
                          className="w-14 h-14 rounded-2xl bg-white border-2 border-orange-100 flex items-center justify-center hover:bg-orange-50 transition-colors"
                        >
                          <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="mt-12 text-gray-300 text-xs font-bold tracking-widest uppercase flex items-center gap-3">
        <span>Tailored by Gemini AI</span>
        <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
        <span>Est. 2026</span>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
      `}</style>
    </div>
  );
};

export default App;
