
import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay, EffectFade, EffectCube, EffectFlip, EffectCoverflow } from 'swiper/modules';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Trash2, Eye, Code, ArrowLeft, ArrowRight } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/effect-fade';
import 'swiper/css/effect-cube';
import 'swiper/css/effect-flip';
import 'swiper/css/effect-coverflow';

interface Slide {
  id: string;
  title: string;
  content: string;
  image?: string;
  backgroundColor: string;
}

interface SwiperConfig {
  slidesPerView: number;
  spaceBetween: number;
  loop: boolean;
  centeredSlides: boolean;
  autoplay: {
    enabled: boolean;
    delay: number;
    disableOnInteraction: boolean;
  };
  navigation: {
    enabled: boolean;
  };
  pagination: {
    enabled: boolean;
    clickable: boolean;
    type: 'bullets' | 'fraction' | 'progressbar';
  };
  scrollbar: {
    enabled: boolean;
    draggable: boolean;
  };
  effect: 'slide' | 'fade' | 'cube' | 'flip' | 'coverflow';
  speed: number;
  direction: 'horizontal' | 'vertical';
  breakpoints: {
    640: { slidesPerView: number; spaceBetween: number };
    768: { slidesPerView: number; spaceBetween: number };
    1024: { slidesPerView: number; spaceBetween: number };
  };
}

const SwiperBuilder = () => {
  const [slides, setSlides] = useState<Slide[]>([
    {
      id: '1',
      title: 'First Slide',
      content: 'This is the content of the first slide. You can edit this text.',
      backgroundColor: '#3B82F6'
    },
    {
      id: '2',
      title: 'Second Slide',
      content: 'This is the content of the second slide. Customize it as needed.',
      backgroundColor: '#10B981'
    },
    {
      id: '3',
      title: 'Third Slide',
      content: 'This is the content of the third slide. Add your own content here.',
      backgroundColor: '#F59E0B'
    }
  ]);

  const [config, setConfig] = useState<SwiperConfig>({
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    centeredSlides: false,
    autoplay: {
      enabled: true,
      delay: 3000,
      disableOnInteraction: false
    },
    navigation: {
      enabled: true
    },
    pagination: {
      enabled: true,
      clickable: true,
      type: 'bullets'
    },
    scrollbar: {
      enabled: false,
      draggable: true
    },
    effect: 'slide',
    speed: 300,
    direction: 'horizontal',
    breakpoints: {
      640: { slidesPerView: 1, spaceBetween: 20 },
      768: { slidesPerView: 2, spaceBetween: 30 },
      1024: { slidesPerView: 3, spaceBetween: 40 }
    }
  });

  const [activeSlide, setActiveSlide] = useState<string>('1');
  const [showCode, setShowCode] = useState(false);

  const addSlide = () => {
    const newId = (slides.length + 1).toString();
    const newSlide: Slide = {
      id: newId,
      title: `Slide ${newId}`,
      content: 'New slide content. Edit this text to customize your slide.',
      backgroundColor: '#6366F1'
    };
    setSlides([...slides, newSlide]);
    setActiveSlide(newId);
    toast({
      title: "Slide Added",
      description: "A new slide has been added to your slider.",
    });
  };

  const removeSlide = (id: string) => {
    if (slides.length <= 1) {
      toast({
        title: "Cannot Remove",
        description: "You must have at least one slide.",
        variant: "destructive"
      });
      return;
    }
    setSlides(slides.filter(slide => slide.id !== id));
    if (activeSlide === id) {
      setActiveSlide(slides[0].id);
    }
    toast({
      title: "Slide Removed",
      description: "The slide has been removed from your slider.",
    });
  };

  const updateSlide = (id: string, updates: Partial<Slide>) => {
    setSlides(slides.map(slide => 
      slide.id === id ? { ...slide, ...updates } : slide
    ));
  };

  const updateConfig = (updates: Partial<SwiperConfig>) => {
    setConfig({ ...config, ...updates });
  };

  const getSwiperModules = () => {
    const modules = [A11y];
    if (config.navigation.enabled) modules.push(Navigation);
    if (config.pagination.enabled) modules.push(Pagination);
    if (config.scrollbar.enabled) modules.push(Scrollbar);
    if (config.autoplay.enabled) modules.push(Autoplay);
    if (config.effect === 'fade') modules.push(EffectFade);
    if (config.effect === 'cube') modules.push(EffectCube);
    if (config.effect === 'flip') modules.push(EffectFlip);
    if (config.effect === 'coverflow') modules.push(EffectCoverflow);
    return modules;
  };

  const generateCode = () => {
    const modulesImport = getSwiperModules().map(m => m.name).join(', ');
    const configStr = JSON.stringify(config, null, 2);
    const slidesStr = slides.map(slide => 
      `<SwiperSlide>
  <div style={{ backgroundColor: '${slide.backgroundColor}', padding: '60px 20px', color: 'white', textAlign: 'center', minHeight: '300px' }}>
    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>${slide.title}</h2>
    <p>${slide.content}</p>
  </div>
</SwiperSlide>`
    ).join('\n');

    return `import { Swiper, SwiperSlide } from 'swiper/react';
import { ${modulesImport} } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const MySwiper = () => {
  const config = ${configStr};
  
  return (
    <Swiper
      modules={[${modulesImport}]}
      slidesPerView={config.slidesPerView}
      spaceBetween={config.spaceBetween}
      loop={config.loop}
      centeredSlides={config.centeredSlides}
      ${config.autoplay.enabled ? `autoplay={{
        delay: ${config.autoplay.delay},
        disableOnInteraction: ${config.autoplay.disableOnInteraction}
      }}` : ''}
      ${config.navigation.enabled ? 'navigation' : ''}
      ${config.pagination.enabled ? `pagination={{
        clickable: ${config.pagination.clickable},
        type: '${config.pagination.type}'
      }}` : ''}
      ${config.scrollbar.enabled ? `scrollbar={{ draggable: ${config.scrollbar.draggable} }}` : ''}
      effect="${config.effect}"
      speed={config.speed}
      direction="${config.direction}"
      breakpoints={config.breakpoints}
    >
      ${slidesStr}
    </Swiper>
  );
};`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Swiper Builder</h1>
          <p className="text-slate-600">Create beautiful, responsive sliders with ease</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Configuration Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Configuration
                  <div className="flex gap-2">
                    <Button
                      variant={showCode ? "default" : "outline"}
                      size="sm"
                      onClick={() => setShowCode(!showCode)}
                    >
                      <Code className="h-4 w-4 mr-2" />
                      {showCode ? 'Hide Code' : 'Show Code'}
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {showCode ? (
                  <div className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto">
                    <pre className="text-sm whitespace-pre-wrap">{generateCode()}</pre>
                  </div>
                ) : (
                  <Tabs defaultValue="slides" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="slides">Slides</TabsTrigger>
                      <TabsTrigger value="basic">Basic</TabsTrigger>
                      <TabsTrigger value="effects">Effects</TabsTrigger>
                      <TabsTrigger value="responsive">Responsive</TabsTrigger>
                    </TabsList>

                    <TabsContent value="slides" className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">Manage Slides</h3>
                        <Button onClick={addSlide} size="sm">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Slide
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        {slides.map((slide) => (
                          <div
                            key={slide.id}
                            className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                              activeSlide === slide.id 
                                ? 'border-blue-500 bg-blue-50' 
                                : 'border-slate-200 hover:border-slate-300'
                            }`}
                            onClick={() => setActiveSlide(slide.id)}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{slide.title}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeSlide(slide.id);
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {activeSlide && (
                        <div className="space-y-4 border-t pt-4">
                          <h4 className="font-semibold">Edit Active Slide</h4>
                          {slides.map((slide) => 
                            slide.id === activeSlide ? (
                              <div key={slide.id} className="space-y-4">
                                <div>
                                  <Label htmlFor="title">Title</Label>
                                  <Input
                                    id="title"
                                    value={slide.title}
                                    onChange={(e) => updateSlide(slide.id, { title: e.target.value })}
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="content">Content</Label>
                                  <Textarea
                                    id="content"
                                    value={slide.content}
                                    onChange={(e) => updateSlide(slide.id, { content: e.target.value })}
                                    rows={3}
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="backgroundColor">Background Color</Label>
                                  <Input
                                    id="backgroundColor"
                                    type="color"
                                    value={slide.backgroundColor}
                                    onChange={(e) => updateSlide(slide.id, { backgroundColor: e.target.value })}
                                  />
                                </div>
                              </div>
                            ) : null
                          )}
                        </div>
                      )}
                    </TabsContent>

                    <TabsContent value="basic" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Slides Per View</Label>
                          <div className="mt-2">
                            <Slider
                              value={[config.slidesPerView]}
                              onValueChange={(value) => updateConfig({ slidesPerView: value[0] })}
                              max={5}
                              min={1}
                              step={1}
                            />
                            <span className="text-sm text-slate-600">{config.slidesPerView}</span>
                          </div>
                        </div>
                        <div>
                          <Label>Space Between</Label>
                          <div className="mt-2">
                            <Slider
                              value={[config.spaceBetween]}
                              onValueChange={(value) => updateConfig({ spaceBetween: value[0] })}
                              max={100}
                              min={0}
                              step={10}
                            />
                            <span className="text-sm text-slate-600">{config.spaceBetween}px</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center space-x-2">
                          <Switch
                            id="loop"
                            checked={config.loop}
                            onCheckedChange={(checked) => updateConfig({ loop: checked })}
                          />
                          <Label htmlFor="loop">Loop</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch
                            id="centeredSlides"
                            checked={config.centeredSlides}
                            onCheckedChange={(checked) => updateConfig({ centeredSlides: checked })}
                          />
                          <Label htmlFor="centeredSlides">Centered Slides</Label>
                        </div>
                      </div>

                      <div>
                        <Label>Direction</Label>
                        <Select
                          value={config.direction}
                          onValueChange={(value: 'horizontal' | 'vertical') => 
                            updateConfig({ direction: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="horizontal">Horizontal</SelectItem>
                            <SelectItem value="vertical">Vertical</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label>Speed (ms)</Label>
                        <div className="mt-2">
                          <Slider
                            value={[config.speed]}
                            onValueChange={(value) => updateConfig({ speed: value[0] })}
                            max={2000}
                            min={100}
                            step={100}
                          />
                          <span className="text-sm text-slate-600">{config.speed}ms</span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-semibold">Navigation & Controls</h4>
                        
                        <div className="flex items-center space-x-2">
                          <Switch
                            id="navigation"
                            checked={config.navigation.enabled}
                            onCheckedChange={(checked) => 
                              updateConfig({ navigation: { ...config.navigation, enabled: checked } })
                            }
                          />
                          <Label htmlFor="navigation">Navigation Arrows</Label>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Switch
                              id="pagination"
                              checked={config.pagination.enabled}
                              onCheckedChange={(checked) => 
                                updateConfig({ pagination: { ...config.pagination, enabled: checked } })
                              }
                            />
                            <Label htmlFor="pagination">Pagination</Label>
                          </div>
                          {config.pagination.enabled && (
                            <div className="ml-6 space-y-2">
                              <div className="flex items-center space-x-2">
                                <Switch
                                  id="paginationClickable"
                                  checked={config.pagination.clickable}
                                  onCheckedChange={(checked) => 
                                    updateConfig({ pagination: { ...config.pagination, clickable: checked } })
                                  }
                                />
                                <Label htmlFor="paginationClickable">Clickable</Label>
                              </div>
                              <div>
                                <Label>Type</Label>
                                <Select
                                  value={config.pagination.type}
                                  onValueChange={(value: 'bullets' | 'fraction' | 'progressbar') => 
                                    updateConfig({ pagination: { ...config.pagination, type: value } })
                                  }
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="bullets">Bullets</SelectItem>
                                    <SelectItem value="fraction">Fraction</SelectItem>
                                    <SelectItem value="progressbar">Progress Bar</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Switch
                              id="scrollbar"
                              checked={config.scrollbar.enabled}
                              onCheckedChange={(checked) => 
                                updateConfig({ scrollbar: { ...config.scrollbar, enabled: checked } })
                              }
                            />
                            <Label htmlFor="scrollbar">Scrollbar</Label>
                          </div>
                          {config.scrollbar.enabled && (
                            <div className="ml-6">
                              <div className="flex items-center space-x-2">
                                <Switch
                                  id="scrollbarDraggable"
                                  checked={config.scrollbar.draggable}
                                  onCheckedChange={(checked) => 
                                    updateConfig({ scrollbar: { ...config.scrollbar, draggable: checked } })
                                  }
                                />
                                <Label htmlFor="scrollbarDraggable">Draggable</Label>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Switch
                              id="autoplay"
                              checked={config.autoplay.enabled}
                              onCheckedChange={(checked) => 
                                updateConfig({ autoplay: { ...config.autoplay, enabled: checked } })
                              }
                            />
                            <Label htmlFor="autoplay">Autoplay</Label>
                          </div>
                          {config.autoplay.enabled && (
                            <div className="ml-6 space-y-2">
                              <div>
                                <Label>Delay (ms)</Label>
                                <div className="mt-2">
                                  <Slider
                                    value={[config.autoplay.delay]}
                                    onValueChange={(value) => 
                                      updateConfig({ autoplay: { ...config.autoplay, delay: value[0] } })
                                    }
                                    max={10000}
                                    min={1000}
                                    step={500}
                                  />
                                  <span className="text-sm text-slate-600">{config.autoplay.delay}ms</span>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Switch
                                  id="disableOnInteraction"
                                  checked={config.autoplay.disableOnInteraction}
                                  onCheckedChange={(checked) => 
                                    updateConfig({ autoplay: { ...config.autoplay, disableOnInteraction: checked } })
                                  }
                                />
                                <Label htmlFor="disableOnInteraction">Disable on Interaction</Label>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="effects" className="space-y-4">
                      <div>
                        <Label>Effect</Label>
                        <Select
                          value={config.effect}
                          onValueChange={(value: 'slide' | 'fade' | 'cube' | 'flip' | 'coverflow') => 
                            updateConfig({ effect: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="slide">Slide</SelectItem>
                            <SelectItem value="fade">Fade</SelectItem>
                            <SelectItem value="cube">Cube</SelectItem>
                            <SelectItem value="flip">Flip</SelectItem>
                            <SelectItem value="coverflow">Coverflow</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <h4 className="font-semibold mb-2">Effect Information</h4>
                        <div className="text-sm text-slate-600">
                          {config.effect === 'slide' && "Standard sliding transition between slides."}
                          {config.effect === 'fade' && "Smooth fade transition. Works best with 1 slide per view."}
                          {config.effect === 'cube' && "3D cube rotation effect. Requires 1 slide per view."}
                          {config.effect === 'flip' && "3D flip transition effect. Requires 1 slide per view."}
                          {config.effect === 'coverflow' && "Apple-style coverflow effect with perspective."}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="responsive" className="space-y-4">
                      <h4 className="font-semibold">Responsive Breakpoints</h4>
                      
                      <div className="space-y-4">
                        <div className="border border-slate-200 rounded-lg p-4">
                          <Label className="font-medium">Mobile (640px)</Label>
                          <div className="grid grid-cols-2 gap-4 mt-2">
                            <div>
                              <Label className="text-sm">Slides Per View</Label>
                              <Slider
                                value={[config.breakpoints[640].slidesPerView]}
                                onValueChange={(value) => updateConfig({
                                  breakpoints: {
                                    ...config.breakpoints,
                                    640: { ...config.breakpoints[640], slidesPerView: value[0] }
                                  }
                                })}
                                max={3}
                                min={1}
                                step={1}
                              />
                              <span className="text-xs text-slate-600">{config.breakpoints[640].slidesPerView}</span>
                            </div>
                            <div>
                              <Label className="text-sm">Space Between</Label>
                              <Slider
                                value={[config.breakpoints[640].spaceBetween]}
                                onValueChange={(value) => updateConfig({
                                  breakpoints: {
                                    ...config.breakpoints,
                                    640: { ...config.breakpoints[640], spaceBetween: value[0] }
                                  }
                                })}
                                max={50}
                                min={0}
                                step={5}
                              />
                              <span className="text-xs text-slate-600">{config.breakpoints[640].spaceBetween}px</span>
                            </div>
                          </div>
                        </div>

                        <div className="border border-slate-200 rounded-lg p-4">
                          <Label className="font-medium">Tablet (768px)</Label>
                          <div className="grid grid-cols-2 gap-4 mt-2">
                            <div>
                              <Label className="text-sm">Slides Per View</Label>
                              <Slider
                                value={[config.breakpoints[768].slidesPerView]}
                                onValueChange={(value) => updateConfig({
                                  breakpoints: {
                                    ...config.breakpoints,
                                    768: { ...config.breakpoints[768], slidesPerView: value[0] }
                                  }
                                })}
                                max={4}
                                min={1}
                                step={1}
                              />
                              <span className="text-xs text-slate-600">{config.breakpoints[768].slidesPerView}</span>
                            </div>
                            <div>
                              <Label className="text-sm">Space Between</Label>
                              <Slider
                                value={[config.breakpoints[768].spaceBetween]}
                                onValueChange={(value) => updateConfig({
                                  breakpoints: {
                                    ...config.breakpoints,
                                    768: { ...config.breakpoints[768], spaceBetween: value[0] }
                                  }
                                })}
                                max={100}
                                min={0}
                                step={10}
                              />
                              <span className="text-xs text-slate-600">{config.breakpoints[768].spaceBetween}px</span>
                            </div>
                          </div>
                        </div>

                        <div className="border border-slate-200 rounded-lg p-4">
                          <Label className="font-medium">Desktop (1024px)</Label>
                          <div className="grid grid-cols-2 gap-4 mt-2">
                            <div>
                              <Label className="text-sm">Slides Per View</Label>
                              <Slider
                                value={[config.breakpoints[1024].slidesPerView]}
                                onValueChange={(value) => updateConfig({
                                  breakpoints: {
                                    ...config.breakpoints,
                                    1024: { ...config.breakpoints[1024], slidesPerView: value[0] }
                                  }
                                })}
                                max={5}
                                min={1}
                                step={1}
                              />
                              <span className="text-xs text-slate-600">{config.breakpoints[1024].slidesPerView}</span>
                            </div>
                            <div>
                              <Label className="text-sm">Space Between</Label>
                              <Slider
                                value={[config.breakpoints[1024].spaceBetween]}
                                onValueChange={(value) => updateConfig({
                                  breakpoints: {
                                    ...config.breakpoints,
                                    1024: { ...config.breakpoints[1024], spaceBetween: value[0] }
                                  }
                                })}
                                max={100}
                                min={0}
                                step={10}
                              />
                              <span className="text-xs text-slate-600">{config.breakpoints[1024].spaceBetween}px</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Preview Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Eye className="h-5 w-5 mr-2" />
                  Live Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-white p-6 rounded-lg shadow-inner">
                  <Swiper
                    modules={getSwiperModules()}
                    slidesPerView={config.slidesPerView}
                    spaceBetween={config.spaceBetween}
                    loop={config.loop}
                    centeredSlides={config.centeredSlides}
                    autoplay={config.autoplay.enabled ? {
                      delay: config.autoplay.delay,
                      disableOnInteraction: config.autoplay.disableOnInteraction
                    } : false}
                    navigation={config.navigation.enabled}
                    pagination={config.pagination.enabled ? {
                      clickable: config.pagination.clickable,
                      type: config.pagination.type
                    } : false}
                    scrollbar={config.scrollbar.enabled ? {
                      draggable: config.scrollbar.draggable
                    } : false}
                    effect={config.effect}
                    speed={config.speed}
                    direction={config.direction}
                    breakpoints={config.breakpoints}
                    className="rounded-lg overflow-hidden"
                  >
                    {slides.map((slide) => (
                      <SwiperSlide key={slide.id}>
                        <div
                          style={{
                            backgroundColor: slide.backgroundColor,
                            padding: '60px 20px',
                            color: 'white',
                            textAlign: 'center',
                            minHeight: '300px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center'
                          }}
                        >
                          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 'bold' }}>
                            {slide.title}
                          </h2>
                          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', maxWidth: '600px' }}>
                            {slide.content}
                          </p>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{slides.length}</div>
                  <div className="text-sm text-blue-600">Total Slides</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{config.effect}</div>
                  <div className="text-sm text-green-600">Effect Type</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{config.slidesPerView}</div>
                  <div className="text-sm text-purple-600">Slides/View</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">{config.speed}ms</div>
                  <div className="text-sm text-orange-600">Speed</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwiperBuilder;
