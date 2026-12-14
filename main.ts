import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `LOCK THE LOOK: 60s, 12x5s shots
1 BIBLE Pip,9,3-heads,round face,amber eyes,freckles,teal bob+red clip,mustard hoodie#E8A812,navy shorts,brass key. Sheet front/3-4/side/back,6 expressions,4 poses,flat light;freeze REF1-3,swap traits never wording.
2 PASTE verbatim:'[bible]+[action/emotion]+[WS/MS/CU+camera]+[place/time/light]+soft2D clean-line flat-color NEG:new face/hair/outfit,extra limbs/fingers,text,watermark,morph'
3 LOCK REF1-3/shot wt.8,fixed seed/shot;LoRA if any:24 imgs,trigger PIPLOCK,.75. Same wardrobe/prop/bg plate,screen direction;last frame=next first,match-cut,.5s handles.
4 VOICE FIRST 1 ID/clone;card:bright child 150wpm +2st,emotion/line. Record dialogue,animate to beats;lip-sync CU A/E/I/O/M,blink 3-5s;-14LUFS,ambience low,music -18dB under speech,SFX on action.
5 FINISH gen720p,on-model only;deflicker,inpaint face/hands,upscale2x1080x1920,12>24fps,grain;H.264 16Mbps,AAC320k.
6 FIX drift:ref.9/motion low;outfit:restate+REF;flicker:seed+1;lip:shift+-2f;bg:reuse plate.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
