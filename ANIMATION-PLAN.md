# Ambarsari Chaska - Animation Video Plan

## Current State
- **Home Page**: ✅ Has ScrollCanvas with 458 frames (Kulhad Pizza 3-act scroll animation)
- **Video Sources**: `content-resources/kulhadpizzavideo.mp4`, `content-resources/kulhadpizzaendvideo.mp4`, `content-resources/scroll-animation.mp4`
- **Remotion**: ✅ Installed v4.0.461

## Pages Needing Video Backgrounds

### 1. Menu Page (`/menu`)
**Concept**: Food in Motion
- **Background Video**: Slow-motion cheese pull on kulhad pizza, floating ingredients in zero-gravity style
- **Duration**: 10-15 seconds loop
- **Mood**: Appetizing, warm, cinematic
- **Color Treatment**: Warm gold tones (#FFC000), deep blacks

### 2. Services Page (`/services`)
**Concept**: Events in Action
- **Background Video**: Festival atmosphere, food van setup, crowds enjoying food
- **Duration**: 10-15 seconds loop
- **Mood**: Energetic, professional, welcoming
- **Color Treatment**: Gold accents, crowd energy

### 3. About Page (`/about`)
**Concept**: Kitchen & Passion
- **Background Video**: Chef preparing food, hands working with dough, kulhads being filled
- **Duration**: 10-15 seconds loop
- **Mood**: Warm, authentic, artisanal
- **Color Treatment**: Warm amber, steam rising

### 4. Gallery Page (`/gallery`)
**Concept**: Visual Feast
- **Background Video**: Food items being plated, close-up shots, golden hour lighting
- **Duration**: 10-15 seconds loop
- **Mood**: Premium, appetizing, aspirational
- **Color Treatment**: High contrast, warm food tones

### 5. Contact Page (`/contact`)
**Concept**: Warm Invitation
- **Background Video**: Steam rising from kulhad chai, warm lighting, ambient atmosphere
- **Duration**: 10-15 seconds loop
- **Mood**: Inviting, cozy, welcoming
- **Color Treatment**: Warm amber, soft focus

---

## Implementation Approach

### Option A: Video Backgrounds (Current Best Practice)
1. Generate videos using AI (ElevenLabs, Runway, Kling)
2. Add as `<video>` backgrounds with CSS overlay
3. Use `autoPlay`, `loop`, `muted`, `playsInline`
4. Add dark overlay for text readability

### Option B: Remotion Player (Interactive)
1. Create Remotion compositions for each section
2. Embed using `@remotion/player`
3. Can make interactive/animated based on scroll

### Option C: Hybrid (Recommended)
1. Hero sections use Remotion Player for scroll-linked animation
2. Page backgrounds use video loops
3. Individual elements use CSS animations

---

## Video Prompt Templates

### Kulhad Pizza Close-Up (Menu Background)
```
Slow motion close-up of kulhad pizza,
golden cheese stretching and pulling in ultra slow motion,
steam rising, clay pot visible,
dark background with warm golden spotlight,
cinematic food photography style,
ultra slow motion, luxury food advertisement quality
```

### Festival Crowd (Services Background)
```
Vibrant food festival atmosphere,
people enjoying street food,
food van in background,
warm evening lighting,
golden hour tones,
cinematic documentary style
```

### Chef Hands (About Background)
```
Chef hands kneading dough,
slow motion,
warm kitchen lighting,
steam rising from pots,
authentic artisanal preparation,
cinematic food documentary style
```

### Food Plating (Gallery Background)
```
Professional food plating,
garnish being added,
golden hour lighting,
shallow depth of field,
luxury restaurant advertisement style,
cinematic slow motion
```

### Steaming Kulhad (Contact Background)
```
Kulhad chai with steam rising,
warm ambient lighting,
soft focus background,
cozy evening atmosphere,
cinematic lifestyle photography,
slow motion steam wisps
```

---

## Technical Implementation

### For Video Backgrounds:
```tsx
<section className="relative overflow-hidden">
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source src="/videos/menu-bg.mp4" type="video/mp4" />
  </video>
  <div className="absolute inset-0 bg-black/70" /> {/* Overlay */}
  <div className="relative z-10">
    {/* Content */}
  </div>
</section>
```

### For Remotion Player:
```tsx
import { Player, PlayerRef } from "@remotion/player";
import { MyComposition } from "@/remotion/compositions";

<Player
  ref={playerRef}
  compositionWidth={1920}
  compositionHeight={1080}
  durationInFrames={150}
  fps={30}
  controls={false}
  loop={true}
  render={<MyComposition />}
/>
```

---

## Priority Order

1. **Menu Page** - Most important for food business (appetite appeal)
2. **Home Page Enhancement** - Add more scroll animations for other food items
3. **Services Page** - Event atmosphere
4. **About Page** - Human element
5. **Gallery Page** - Visual showcase
6. **Contact Page** - Ambient warmth

---

## Next Steps

1. Generate videos using AI video tools (ElevenLabs Veo, Runway, Kling)
2. Compress and optimize videos for web
3. Add video elements to pages
4. Test on mobile devices
5. Consider Remotion Player for interactive sections