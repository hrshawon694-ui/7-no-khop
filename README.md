# নকহপ — মর্গের সাত নম্বর খোপ (Remotion, 9:16)

    npm install
    npx remotion studio src/index.ts      # প্রিভিউ
    npx remotion render src/index.ts Story out/video.mp4

- ভয়েসওভার: public/voice1.mp3, public/voice2.mp3
- SFX (সিন্থেসাইজড): public/sfx/*.wav  (python3 scripts/gen_sfx.py)
- টাইমিং ডেটা SRT থেকে: python3 scripts/gen_data.py  (src/data/*)
- সিন কোড: src/scenes/scenes1.tsx (১–৫), scenes2.tsx (৬–১০), scenes3.tsx (১১–১৬)
