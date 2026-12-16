// LOTTO 2: LA LEZIONE (VSL Friends IT): perché Friends, inglese essenziale, imbuto fino a 1 scena, allenamento concentrato, il musicista, gli obiettivi.
// Base: netflix-trick/c2.tsx (mismo motion) con escenas reales de Friends, palabras de ejemplo en INGLÉS e testi in italiano. at() = testo esatto del copione.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Chave, Visto, Conta, Traco, useLin } from "./tema";
import { EsforcoEps, Mapa, pinosMundo, useTx, ROXO, useAt, TK, Player, SubES, SubCola, useClipT, Clipe, Chip, Giga, Riscado, Barra, Cabeca, Meio, Sub, Coment, Painel, VERM, CINZA, CLIPS } from "./kit";

const B: React.FC<{ children: React.ReactNode; cor?: string }> = ({ children, cor = "#fff" }) => { const { tx } = useTx(); return <span style={{ color: tx(cor), fontWeight: 800 }}>{children}</span>; };

// "ya oíste hablar de Friends"
export const Dica: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="英語を勉強したことがあるなら" top={150}><TK t="聞いたこと *ありますよね*" d={0} size={108} /></Cabeca>
      <Meio top={520}>
        <Pop d={at("フレンズというドラマの名前は") - 4} from={0.9}>
          <div style={{ width: 920, background: "#6D3FF2", borderRadius: "70px 70px 70px 16px", padding: "64px 60px", fontFamily: FONTE.tit, fontWeight: 700, fontSize: 100, lineHeight: 1.25, letterSpacing: -2, wordBreak: "auto-phrase" as any, color: "#FFFFFF", boxShadow: "0 40px 80px -30px rgba(109,63,242,.6)" }}>「フレンズで英語を学ぼう」</div>
        </Pop>
      </Meio>
      <Meio top={1260}>
        <Slot itens={[
          [at("好きな人もいれば"), <Sub size={76}><B>好きな人</B>もいれば</Sub>],
          [at("そうでない人もいます"), <Sub size={76} cor={CINZA}><B cor={VERM}>そうでない人</B>も</Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// quien se volvió fluido usó Friends
export const Series: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="本当に英語が話せる人" top={150}>
        <Slot itens={[[0, <TK t="フレンズを *使っている*" d={0} size={130} />], [at("面白いのは、なぜ"), <Titulo size={150}>なぜ？</Titulo>], [at("そして、フレンズで英語を身につけるいちばん"), <Titulo size={104}><span style={{ color: VERM }}>いちばんいい方法</span>は？</Titulo>]]} />
      </Cabeca>
      <Meio top={640}><Player clip="c0" ini={4} w={1000} barra={null} /></Meio>
    </Tela>
  );
};

// conversación del día a día = inglés esencial
export const Cotidiano: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c4", 0);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="フレンズは" top={150}><TK t="日常会話の *ドラマ*" d={0} size={104} /></Cabeca>
      <Meio top={520}><Player clip="c4" w={1000} barra={tc / CLIPS.c4.dur} sub={<SubES clip="c4" tc={tc} size={46} />} /></Meio>
      <Meio top={1200} style={{ gap: 30 }}>
        <Reveal d={at("私たちがふだんの会話で")}><Sub size={60}><B>ふだんの会話</B>で話す話題ばかり</Sub></Reveal>
        <Pop d={at("コア英語と呼んでいる")}><Chip size={84} fundo={ROXO} borda={ROXO} cor="#fff">コア英語</Chip></Pop>
      </Meio>
    </Tela>
  );
};

// película de ciencia ficción × serie de conversación: el vocabulario
const Lista: React.FC<{ tit: string; itens: string[]; d: number; morto?: number; vivo?: boolean }> = ({ tit, itens, d, morto = 99999, vivo = false }) => {
  const f = useCurrentFrame();
  if (f < d) return null;
  const m = f >= morto;
  return (
    <Painel w={960} pad={46} style={{ opacity: m ? 0.5 : 1, border: vivo ? `3px solid ${VERM}` : undefined }}>
      <Rotulo cor={vivo ? "#fff" : CINZA} size={32} style={{ textAlign: "left", marginBottom: 22 }}>{tit}</Rotulo>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 34px", fontFamily: FONTE.tit, fontWeight: 700, fontSize: 76, letterSpacing: -2, lineHeight: 1.1, color: vivo ? "var(--tx)" : CINZA }}>
        {itens.map((w, i) => <span key={i}>{m ? <Riscado d={morto + i * 3}>{w}</Riscado> : w}</span>)}
      </div>
    </Painel>
  );
};
export const Vocab: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const conv = at("会話でいちばんよく使う言葉が");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="そこで出てくる言葉" top={150}><TK t="どのドラマでも *いいわけではない*" d={0} size={112} /></Cabeca>
      <Meio top={520} style={{ gap: 44 }}>
        <Lista tit="SF · 特殊な話題" itens={["wormhole", "hyperdrive", "quantum flux"]} d={at("SF映画や、特殊な")} morto={conv} />
        <Lista tit="フレンズ · 会話" itens={["I don't know", "come on", "what's up?", "I mean", "you know"]} d={conv} vivo />
      </Meio>
    </Tela>
  );
};

// 500 palabras (Paul Nation)
export const Quinhentas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const q = at("500語をスラスラ");
  const n = Math.round(useLin(q, 50) * 500);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="ポール・ネーション · 言語学者" top={150} />
      <Meio top={290}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(25, 30px)", gap: 8 }}>
          {Array.from({ length: 500 }, (_, i) => <div key={i} style={{ width: 30, height: 30, borderRadius: 7, background: f >= q && i < n ? VERM : "var(--tr)" }} />)}
        </div>
      </Meio>
      <Meio top={1100} style={{ gap: 0 }}>
        <Giga size={330}>{f >= q ? n : 0}</Giga>
        <Slot itens={[[q, <Sub size={70}>語</Sub>], [at("十分すぎるほど"), <Sub size={64}>この先ずっと英語で会話するのに<br /><B cor={VERM}>十分すぎるほど</B></Sub>]]} />
      </Meio>
    </Tela>
  );
};

// la calculadora de palabras (una temporada entera de Friends)
const ROTEIRO = ["— So, what's going on with you?", "— Nothing. There's nothing to tell.", "— Come on, you're going out with the guy.", "— It's not even a date.", "— Okay, so what do you want to do?", "— I don't know. What do you want?", "— You know what? I'm fine.", "— Are you sure you're okay?", "— Yeah, I just need some coffee.", "— Me too. Let's go.", "— Wait, who is that?", "— I have no idea.", "— Okay, that's not what I meant."];
export const Calculadora: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const res = at("800種類");
  const liga = at("単語カウンターに");
  const sobe = interpolate(f, [0, res], [0, -520], { extrapolateRight: "clamp" });
  const rola = f >= liga && f < res;
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="フレンズ · 1シーズン" top={150}><TK t="台本を *単語カウンターに*" d={0} size={96} /></Cabeca>
      <Meio top={500}>
        <Painel w={980} pad={0} style={{ height: 500, overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", left: 44, right: 30, top: 34, transform: `translateY(${sobe}px)`, fontFamily: FONTE.mono, fontWeight: 500, fontSize: 40, lineHeight: 1.75, color: "var(--tx2)", whiteSpace: "nowrap" }}>
            {[...ROTEIRO, ...ROTEIRO].map((l, i) => <div key={i}>{l}</div>)}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150, background: "linear-gradient(180deg, transparent, var(--pn))" }} />
        </Painel>
      </Meio>
      <Meio top={1060} style={{ gap: 4 }}>
        <Slot itens={[[liga, <Rotulo cor={CINZA} size={34}>違う単語を数えています…</Rotulo>], [at("一話ごとと"), <Rotulo cor={CINZA} size={34}>一話ごと · 1シーズン全体</Rotulo>], [res, <Rotulo cor="#fff" size={34}>1シーズン全体の単語（平均）</Rotulo>]]} />
        <Giga size={340} cor={f >= res ? "#fff" : CINZA} style={{ filter: rola ? "blur(3px)" : undefined, marginTop: 20 }}>{f >= res ? <Conta d={res} dur={20} ate={800} /> : rola ? String(100 + ((f * 37) % 899)) : "000"}</Giga>
        <Reveal d={res + 12}><Sub size={62}>たった<B cor={VERM}>800種類</B>ほど</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// you, that, me, who, what, I: más de 100 veces en un solo episodio
export const Mesmas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const ds = [at("you、that、me、who"), at("that、me、who、what"), at("me、who、what、I"), at("who、what、I"), at("what、I といった"), at("I といった単語は")];
  const ws = ["you", "that", "me", "who", "what", "I"];
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="同じ単語が" rotCor="#fff" top={150}><TK t="何度も 何度も *出てくる*" d={0} size={112} acento="#fff" /></Cabeca>
      <Meio top={560}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 300px)", gap: 30 }}>
          {ws.map((w, i) => {
            const on = f >= ds[i];
            const s = interpolate(f - ds[i], [0, 6], [1.18, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return <div key={w} style={{ height: 280, borderRadius: 36, background: on ? "#fff" : "rgba(0,0,0,.28)", border: "2px solid var(--tr)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 116, letterSpacing: -4, color: on ? "#1A0F3D" : "var(--tr)", transform: on ? `scale(${s})` : undefined }}>{w}</div>;
          })}
        </div>
      </Meio>
      <Meio top={1260}><Pop d={at("100回以上も")}><Sub size={70} cor="#fff">たった一話で<B>100回以上</B></Sub></Pop></Meio>
    </Tela>
  );
};

// no tiene sentido aprender cosas nuevas que no vas a usar
export const SemSentido: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const dif = at("ここでは、それとは違う");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="これがわかると" top={150}>
        <Slot itens={[[0, <TK t="使わない 新しいこと？ *意味がない*" d={0} size={100} />], [dif, <Titulo size={110}>時間の<span style={{ color: VERM }}>賢い</span>使い方</Titulo>]]} />
      </Cabeca>
      <Meio top={640}>
        <Slot itens={[
          [at("新しいことを次から次へと"), (
            <Painel w={900} pad={56}>
              <Rotulo cor={CINZA} size={32} style={{ textAlign: "left" }}>今日の単語</Rotulo>
              <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 116, letterSpacing: -5, color: "var(--tx)", margin: "22px 0 8px" }}><Riscado d={at("覚え続けても意味がない")}>pencil sharpener</Riscado></div>
              <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 54, color: CINZA }}>鉛筆削り</div>
              <Reveal d={at("覚え続けても意味がない") + 4}><div style={{ marginTop: 34 }}><Chip size={50} cor="#fff" fundo={ROXO} borda={ROXO}>まず使わない</Chip></div></Reveal>
            </Painel>
          )],
          [dif, <Clipe nome="fone" w={1000} h={700} seg={6} pos="50% 30%" />],
        ]} />
      </Meio>
    </Tela>
  );
};

// FLUIDEZ ESENCIAL (la idea central)
export const EssencialTit: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={520} style={{ gap: 40 }}>
        <Rotulo cor="#fff" size={36}>このコツの核心</Rotulo>
        <Giga size={220} cor="#fff" style={{ lineHeight: 1.15 }}>コア<br />英語力</Giga>
        <Reveal d={at("いちばんよく使われる英語の核")}><Sub size={66} cor="#fff" style={{ maxWidth: 900 }}><B>いちばんよく使われる英語</B>をスラスラ使える力</Sub></Reveal>
      </Meio>
    </Tela>
  );
};
export const Peso: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const foco = at("そして、あなたの時間をすべて");
  const f = useCurrentFrame();
  const v = useLin(foco, 70);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="まずやること" top={150}>
        <Slot itens={[[0, <TK t="重荷を *下ろす*" d={0} size={120} />], [foco, <Titulo size={108}>時間はすべて<span style={{ color: VERM }}>核の部分に</span></Titulo>], [at("たとえばフレンズのような"), <Titulo size={110}><span style={{ color: VERM }}>フレンズ</span>の英語力</Titulo>]]} />
      </Cabeca>
      {f < foco ? (
        <Meio top={640} style={{ gap: 30 }}>
          {["新しい単語", "新しい文法", "新しい時制"].map((w, i) => <Pop key={w} d={at("新しいことを覚え続けるという") - 6 + i * 7}><Chip size={70} cor={CINZA}><Riscado d={at("新しいことを覚え続けるという") + 10 + i * 6}>{w}</Riscado></Chip></Pop>)}
        </Meio>
      ) : f < at("たとえばフレンズのような") ? (
        <Meio top={700} style={{ gap: 30 }}>
          <Rotulo cor={CINZA} size={34}>核の部分の上達度</Rotulo>
          <Barra v={0.12 + v * 0.84} w={920} h={56} />
          <Sub size={64}><B>どんどん上手に</B></Sub>
        </Meio>
      ) : (
        <Meio top={640}><Player clip="c3" w={1000} barra={null} /></Meio>
      )}
    </Tela>
  );
};

// ya conoces esas palabras; solo no eres fluido en ellas
export const JaConhece: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nf = at("ただ、スラスラ使えない");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="少しでも勉強したなら" top={150}>
        <Slot itens={[[0, <TK t="この単語 *もう知っている*" d={0} size={108} />], [nf, <Titulo size={108}>ただ、<span style={{ color: VERM }}>スラスラ</span>使えないだけ</Titulo>], [at("だからこそ、あなたが"), <Titulo size={108}>だから<span style={{ color: VERM }}>ずっと簡単</span></Titulo>]]} />
      </Cabeca>
      <Meio top={600}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 22, width: 960 }}>
          {["hello", "thanks", "I want", "I have", "okay", "let's go", "what?", "I don't know"].map((w, i) => <Pop key={w} d={at("こうした単語は") - 10 + i * 3}><Chip size={70}>{w}</Chip></Pop>)}
        </div>
      </Meio>
      <Meio top={1130} style={{ gap: 26 }}>
        <Reveal d={nf}>
          <div style={{ display: "flex", flexDirection: "column", gap: 30, width: 920 }}>
            {[["知っている", 1, "#fff"], ["スラスラ使える", 0.14, VERM]].map(([r, v, cor]) => (
              <div key={r as string}>
                <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 40, letterSpacing: 3, textTransform: "uppercase", color: CINZA, marginBottom: 12 }}>{r}</div>
                <Barra v={(v as number) * useLin(nf + 4, 16)} w={920} h={44} cor={cor as string} />
              </div>
            ))}
          </div>
        </Reveal>
      </Meio>
    </Tela>
  );
};

// una palabra nueva por día no resuelve
export const PalavraDia: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const np = at("毎日新しい単語をひとつ");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="そのやり方" top={150}>
        <Slot itens={[[0, <TK t="核の部分 *から*" d={0} size={130} />], [np, <Titulo size={96} style={{ whiteSpace: "nowrap" }}><Riscado d={np + 6}>毎日、新しい単語</Riscado></Titulo>]]} />
      </Cabeca>
      <Meio top={560}><Clipe nome="calendario" d={0} w={1000} h={640} seg={7} /></Meio>
      <Meio top={1270}><Reveal d={at("何の役にも立たない")}><Sub size={64}>まず<B cor={VERM}>核の部分</B>をスラスラに</Sub></Reveal></Meio>
    </Tela>
  );
};

// Friends tiene todo lo que necesitas
export const TemTudo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c3", 0);
  const linha = (n: string, txt: React.ReactNode) => (
    <div style={{ display: "flex", alignItems: "center", gap: 30, width: 940 }}>
      <div style={{ flex: "0 0 120px", height: 120, borderRadius: 30, background: VERM, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 64, color: "var(--tx)" }}>{n}</div>
      <div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 76, letterSpacing: -3, lineHeight: 1.04, color: "var(--tx)" }}>{txt}</div>
    </div>
  );
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="ここでフレンズの出番" top={150}><TK t="必要なものが *全部そろっている*" d={0} size={98} /></Cabeca>
      <Meio top={540}><Player clip="c3" w={1000} barra={tc / CLIPS.c3.dur} sub={<SubES clip="c3" tc={tc} size={46} />} /></Meio>
      <Meio top={1220}>
        <Slot itens={[
          [at("よく使う表現"), linha("1", "よく使う表現")],
          [at("単語と単語のつながり方"), linha("2", "単語のつながり方")],
          [at("いちばん使われる語彙"), linha("3", "いちばん使われる語彙")],
          [at("いちばん自然な使われ方"), linha("4", "自然な使われ方で")],
        ]} />
      </Meio>
    </Tela>
  );
};

// 3 temporadas sin entender nada → lo contrario
export const TresTemp: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const op = at("それは、まったく逆");
  const t3 = at("3シーズンをまるごと");
  if (f >= op) return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={600} style={{ gap: 30 }}>
        <Rotulo cor="#fff" size={36}>もっとずっといいやり方</Rotulo>
        <Pop d={op} from={0.8}><Giga size={150} cor="#fff" style={{ lineHeight: 1.25 }}>まったく<br />逆のことを</Giga></Pop>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="ほとんどの人がやること" top={150}>
        <Slot itens={[[0, <TK t="ドラマや 映画で *英語*" d={0} size={112} />], [t3, <Titulo size={112}>3シーズンをまるごと</Titulo>], [at("悪くなさそうに"), <Titulo size={112}>効果は…<span style={{ color: CINZA }}>少しだけ</span></Titulo>], [at("もっとずっといいやり方"), <Titulo size={112}><span style={{ color: VERM }}>もっといい</span>やり方</Titulo>]]} />
      </Cabeca>
      <Meio top={520}>
        <Player clip="c0" ini={8} w={1000} barra={null} escuro={0.25} sub={<div style={{ fontFamily: FONTE.sans, fontWeight: 700, fontSize: 48, color: "var(--tx)", textAlign: "center", filter: "blur(6px)" }}>theresgottobesomethingwrongwithhim</div>} />
      </Meio>
      <Meio top={1160} style={{ gap: 24 }}>
        {[1, 2, 3].map((s) => {
          const d = t3 + (s - 1) * 14;
          return (
            <Reveal key={s} d={d}>
              <div style={{ display: "flex", alignItems: "center", gap: 28, width: 940 }}>
                <div style={{ width: 330, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 44, letterSpacing: 3, color: "var(--tx)" }}>シーズン{s}</div>
                <Barra v={interpolate(f - d, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} w={380} h={30} cor="#fff" />
                <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 40, color: CINZA }}>視聴済み</div>
              </div>
            </Reveal>
          );
        })}
        <Reveal d={at("観てしまうんです")}><div style={{ marginTop: 16 }}><Chip size={60} cor="#fff" fundo="rgba(0,0,0,.4)">理解できたのは<B cor={VERM}>ほんの少し</B></Chip></div></Reveal>
      </Meio>
    </Tela>
  );
};

// EL EMBUDO: el idioma entero → esencial → 1 episodio → 1 escena
const NUVEM = "you I the to a it and that what is know no oh just this okay yeah me so don't we have of do in my are it's not I'm like right go on with her out get he all your can was there here want think be well hey for at mean gonna look come guys really she good got one about wait sorry thanks why who time how did all believe tell little love now could would never something nothing everything wormhole hyperdrive photosynthesis jurisprudence thermodynamics otorhinolaryngologist deoxyribonucleic idiosyncrasy".split(" ");
export const Funil: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = [at("英語全体で考えると"), at("だから、コア英語に絞る"), at("だから、フレンズのたった一話に"), at("だから、たったひとつのシーンに"), at("すべては、ここから")];
  let est = -1; e.forEach((d, i) => { if (f >= d) est = i; });
  const W = [980, 700, 470, 470, 1000][Math.max(0, est)], H = [860, 600, 400, 264, 562][Math.max(0, est)];
  const s = est < 0 ? 0 : spring({ frame: f - e[est], fps, config: { damping: 18, stiffness: 130, mass: 0.8 } });
  const Wa = est > 0 ? [980, 700, 470, 470][est - 1] : W, Ha = est > 0 ? [860, 600, 400, 264][est - 1] : H;
  const w = Wa + (W - Wa) * s, h = Ha + (H - Ha) * s;
  const ROT = ["英語全体", "コア英語", "たった一話", "ひとつのシーン", "すべてはここから"];
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="一緒に考えてみましょう" top={150}>
        <Slot itens={[[0, <TK t="少ないほど *集中できる*" d={0} size={104} />], [e[0], <Titulo size={108}>覚えることは<span style={{ color: CINZA }}>山ほど</span></Titulo>], [e[1], <Titulo size={104}>語彙の<span style={{ color: VERM }}>90%以上</span>をカット</Titulo>], [e[2], <Titulo size={108}>たった<span style={{ color: VERM }}>一話</span>に</Titulo>], [e[3], <Titulo size={108}><span style={{ color: VERM }}>ひとつのシーン</span>に</Titulo>]]} />
      </Cabeca>
      {est >= 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 500, height: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {est > 0 && est < 4 && <div style={{ position: "absolute", width: 980, height: 860, borderRadius: 30, border: "2px dashed var(--tr)" }} />}
          <div style={{ position: "relative", width: w, height: h, borderRadius: 30, overflow: "hidden", background: "#15171C", border: `${est >= 1 ? 4 : 1.5}px solid ${est >= 1 ? VERM : "var(--tr)"}` }}>
            {est <= 1 && <div style={{ position: "absolute", inset: 24, display: "flex", flexWrap: "wrap", gap: "6px 16px", alignContent: "flex-start", fontFamily: FONTE.sans, fontWeight: 600, fontSize: 34, lineHeight: 1.2, color: est === 1 ? "#fff" : "#9DA2AD" }}>{(est === 1 ? NUVEM.slice(0, 60) : NUVEM).map((p, i) => <span key={i}>{p}</span>)}</div>}
            {est >= 2 && <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%,-50%) scale(${w / 1000})`, transformOrigin: "50% 50%" }}><Player clip={est === 2 ? "c0" : "c1"} ini={est === 2 ? 2 : 0} d={e[Math.min(est, 3)]} w={1000} raio={0} barra={null} tag={est === 2 ? "第1話" : est === 3 ? "シーン1" : undefined} /></div>}
          </div>
        </div>
      )}
      <Meio top={1440}><Slot itens={e.map((d, i) => [d, <Chip size={62} cor="#fff" fundo={i >= 1 ? VERM : "rgba(255,255,255,.08)"} borda={i >= 1 ? VERM : "var(--tr)"}>{ROT[i]}</Chip>] as [number, React.ReactNode])} /></Meio>
    </Tela>
  );
};

// ENTRENAMIENTO CONCENTRADO: la misma escena, varias veces, hasta dominarla (los 1,9 s de la frase son AVATAR)
export const Focado: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const dom = at("そのシーンを完全に");
  const claro = interpolate(f, [at("何度も繰り返す"), dom + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const { tc } = useClipT("c1", 0);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="私はこう呼んでいます" rotCor="#fff" top={150}><TK t="集中 トレーニング" d={0} size={112} acento="#fff" /></Cabeca>
      <Meio top={520}><Player clip="c1" w={1000} rep barra={tc / CLIPS.c1.dur} sub={claro > 0.95 ? <SubES clip="c1" tc={tc} size={46} /> : <SubCola clip="c1" claro={claro} size={46} />} /></Meio>
      <Meio top={1200} style={{ gap: 26 }}>
        <Slot itens={[
          [at("たくさんのものを浅く"), <Sub size={64} cor="#fff"><Riscado d={at("なんとなく観る") + 4} cor="#fff">たくさん、なんとなく</Riscado></Sub>],
          [at("たったひとつのシーンを選んで"), <Sub size={70} cor="#fff"><B>ひとつのシーン</B>を繰り返す</Sub>],
          [dom, <div style={{ display: "flex", alignItems: "center", gap: 24 }}><Visto d={dom + 4} size={100} cor="#fff" grossura={15} /><Sub size={74} cor="#fff">完全に<B>自分のもの</B></Sub></div>],
        ]} />
      </Meio>
    </Tela>
  );
};

// lo enredado se vuelve nítido; la velocidad era normal
export const Nitido: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c1", 0);
  const vel = at("ふつうの速さで");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="これをやると" top={150}>
        <Slot itens={[[0, <TK t="起こる *いくつかのこと*" d={0} size={112} />], [at("まず、あのモゴモゴ"), <Titulo size={112}>モゴモゴが<span style={{ color: VERM }}>くっきり</span></Titulo>], [at("そして、実は"), <Titulo size={112}>実は<span style={{ color: VERM }}>ふつうの速さ</span>だった</Titulo>]]} />
      </Cabeca>
      <Meio top={540}><Player clip="c1" w={1000} barra={tc / CLIPS.c1.dur} sub={<SubES clip="c1" tc={tc} size={48} />} /></Meio>
      <Meio top={1220}><Pop d={vel}><div style={{ display: "flex", alignItems: "baseline", gap: 26 }}><Giga size={230}>1.0×</Giga><Sub size={64}>ふつうの速さ</Sub></div></Pop></Meio>
    </Tela>
  );
};

// la segunda escena ya es más fácil
export const SegundaCena: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c2", 0);
  const rep = at("同じ英語が何度も何度も");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="次のシーンに進むと" top={150}><TK t="シーン2は *ずっとラク*" d={0} size={104} /></Cabeca>
      <Meio top={520}><Player clip="c2" w={1000} tag="シーン2" barra={tc / CLIPS.c2.dur} sub={<SubES clip="c2" tc={tc} size={48} />} /></Meio>
      <Meio top={1190} style={{ gap: 30 }}>
        <Reveal d={rep}><Sub size={64}>同じ英語が<B cor={VERM}>何度も</B>出てくる</Sub></Reveal>
        <div style={{ display: "flex", gap: 18 }}>{["you", "the", "that", "what", "with"].map((w, i) => <Pop key={w} d={rep + 6 + i * 4}><Chip size={50} cor="#fff" fundo={ROXO} borda={ROXO}>{w}</Chip></Pop>)}</div>
        <Reveal d={rep + 26}><Rotulo cor={CINZA} size={32}>もう練習した単語</Rotulo></Reveal>
      </Meio>
    </Tela>
  );
};

// escena por escena hasta la 1ª meta: el episodio entero, 100 %, sin subtítulos
export const MetaEp: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const cem = at("100パーセント理解するという");
  const ep = at("最初から最後まで、20分");
  const n = Math.round(interpolate(f, [0, cem + 10], [0, 96], { extrapolateRight: "clamp" }));
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="英語の最初の目標" top={150}>
        <Slot itens={[[0, <TK t="シーンを ひとつずつ" d={0} size={116} />], [at("その一話を、字幕なし"), <Titulo size={108}><span style={{ color: VERM }}>一話</span>まるごと</Titulo>], [at("しかも、さっきお話しした"), <Titulo size={108}><Riscado d={at("何年もではなく") + 8}>何年</Riscado>ではなく<span style={{ color: VERM }}>何日</span>で</Titulo>]]} />
      </Cabeca>
      {f < ep ? (
        <>
          <Meio top={520}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 66px)", gap: 12 }}>
              {Array.from({ length: 96 }, (_, i) => <div key={i} style={{ width: 66, height: 66, borderRadius: 14, background: i < n ? VERM : "var(--tr)" }} />)}
            </div>
          </Meio>
          <Meio top={1200} style={{ gap: 6 }}>
            <Giga size={260}>{Math.round((n / 96) * 100)}%</Giga>
            <Slot itens={[[0, <Sub size={60}>理解できるシーン</Sub>], [at("字幕なしの英語で"), <Sub size={64}><B cor={VERM}>字幕なし</B>の英語で</Sub>], [cem, <Sub size={64}><B cor={VERM}>100%</B>理解する</Sub>]]} />
          </Meio>
        </>
      ) : (
        <>
          <Meio top={540}><Player clip="c0" ini={2} d={ep} w={1000} tag="第1話 · 字幕なし" barra={Math.min(1, (f - ep) / (at("しかも、さっきお話しした") - ep + 60))} /></Meio>
          <Meio top={1220}><Slot itens={[[ep, <Sub size={66}>最初から<B>最後まで</B></Sub>], [at("それが、何もかも"), <Sub size={70}><B cor={VERM}>何もかも全部</B>わかる</Sub>]]} /></Meio>
        </>
      )}
    </Tela>
  );
};

// por primera vez: entrenamiento → resultado
export const Resultado: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const d = at("本当に英語をトレーニングしていて");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="そのときの感覚" top={150}><TK t="生まれて *初めて*" d={0} size={124} /></Cabeca>
      <div style={{ position: "absolute", left: 90, top: 560, width: 900, height: 620 }}>
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 900, height: 3, background: "var(--tr)" }} />
        <Traco d={d} dur={50} w={14} cor={VERM} path="M0,600 C200,590 320,520 450,380 S760,90 900,20" />
        <Reveal d={d} style={{ position: "absolute", left: 0, bottom: -70 }}><Rotulo cor={CINZA} size={32}>トレーニング</Rotulo></Reveal>
        <Reveal d={at("その成果が目に見えて")} style={{ position: "absolute", right: 0, top: -90 }}><Chip size={56} cor="#fff" fundo={ROXO} borda={ROXO}>成果</Chip></Reveal>
      </div>
      <Meio top={1340}><Reveal d={d}><Sub size={68}>本当に英語を<B>トレーニング</B>している</Sub></Reveal></Meio>
    </Tela>
  );
};

// los músicos conocen el entrenamiento concentrado
export const Musico: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="集中トレーニングを知る人" top={150}>
        <Slot itens={[[0, <TK t="ミュージシャン" d={0} size={140} />], [at("一度に一曲だけ"), <Titulo size={112}>一度に<span style={{ color: VERM }}>一曲だけ</span></Titulo>]]} />
      </Cabeca>
      <Meio top={520}><Clipe nome="violao" w={1000} h={900} seg={9} /></Meio>
    </Tela>
  );
};
// la canción en fragmentos: un fragmento en repetición; los siguientes son más fáciles. Después: inglés = habilidad
export const Trechos: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const q = at("いくつかに分けて");
  const r = at("その部分がどんどんうまく");
  const facil = at("すると、そこがラクに");
  const prox = at("どんどんラクになっていく");
  const esp = at("英語でも、まったく同じ");
  const seg = [0.18, 0.14, 0.2, 0.16, 0.17, 0.15];
  const voltas = f >= r ? Math.min(6, 1 + Math.floor((f - r) / 14)) : 0;
  return (
    <Tela fundo={f >= esp ? FUNDO_QUENTE : FUNDO_FRIO}>
      <Cabeca rot={f >= esp ? "英語でも" : "ミュージシャンの練習"} rotCor={f >= esp ? "#fff" : CINZA} top={150}>
        <Slot itens={[[0, <TK t="曲全体は *通さない*" d={0} size={112} />], [q, <Titulo size={112}><span style={{ color: VERM }}>いくつかに</span>分ける</Titulo>], [esp, <Titulo size={116}>まったく同じ</Titulo>], [at("英語も楽器と同じで"), <Titulo size={108}>英語は<span style={{ color: "var(--ac)" }}>スキル</span></Titulo>]]} />
      </Cabeca>
      <Meio top={640} style={{ gap: 40 }}>
        <Rotulo cor={f >= esp ? "#fff" : CINZA} size={34}>{f >= esp ? "一話" : "一曲"}</Rotulo>
        <div style={{ display: "flex", gap: f >= q ? 14 : 0, width: 960, height: 200 }}>
          {seg.map((w, i) => {
            const feito = i === 0 ? f >= facil : f >= prox + (i - 1) * 7;
            const ativo = i === 0 && f >= r && f < facil;
            return <div key={i} style={{ flex: w, borderRadius: f >= q ? 22 : 0, background: feito ? (f >= esp ? "#fff" : VERM) : "var(--tr)", border: ativo ? `5px solid ${VERM}` : "1.5px solid var(--tr)", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 54, color: "var(--tx)" }}>{ativo ? `${voltas}×` : ""}</div>;
          })}
        </div>
        <Slot itens={[
          [r, <Sub size={66}><B>ひとつの部分</B>を繰り返す</Sub>],
          [facil, <Sub size={66}>そこが<B cor={VERM}>ラクになる</B></Sub>],
          [at("では、その次の部分"), <Sub size={66}>では、次の部分は？</Sub>],
          [prox, <Sub size={66}><B cor={VERM}>どんどんラクに</B></Sub>],
          [esp, <Sub size={66} cor="#fff">部分 = <B>シーン</B></Sub>],
          [at("トレーニングと繰り返しが"), <Sub size={66} cor="#fff">トレーニング + <B>繰り返し</B></Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// la ventaja: el entrenamiento de oído cabe en tu día
export const Vantagem: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const off = at("和訳をオフにできます");
  const on = 1 - useLin(off, 7);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="耳のトレーニング" top={150}>
        <Slot itens={[[0, <TK t="あなたに *有利なこと*" d={0} size={112} />], [at("鍛えているのは"), <Titulo size={108}>脳の<span style={{ color: VERM }}>自動操縦</span></Titulo>], [off - 30, <Titulo size={100}>頭のなかの和訳 <span style={{ color: f >= off + 4 ? VERM : CINZA }}>{f >= off + 4 ? "OFF" : "ON"}</span></Titulo>]]} />
      </Cabeca>
      <Meio top={540}>
        <Slot itens={[
          [0, <Clipe nome="fone" w={1000} h={700} rot="イヤホンで" seg={4} pos="50% 30%" />],
          [at("一日のなかで別のことを"), <Clipe nome="dirigir" w={1000} h={700} rot="運転しながら" seg={4} />],
          [at("鍛えているのは"), <Clipe nome="bike" w={1000} h={700} rot="運動しながら" seg={5} />],
          [at("別のことをしているときは"), <Clipe nome="dirigir" ini={6} w={1000} h={700} rot="何かをしながら" seg={7} />],
        ]} />
      </Meio>
      <Meio top={1310} style={{ gap: 26 }}>
        {f >= off - 30 && <Chave on={on} w={320} corOn={CINZA} />}
        <Reveal d={at("英語が本当に自分のもの")}><Sub size={66}>英語が<B cor={VERM}>自分のもの</B>になる</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// la confianza para ver otras cosas
export const Confianca: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="ほんの数話で" top={150}><TK t="自信が *ぐっとつく*" d={0} size={116} /></Cabeca>
      <Meio top={520}>
        <Slot itens={[
          [0, <Player clip="c5" w={1000} barra={null} />],
          [at("ほかのものを英語で観る"), <Clipe nome="tv" w={1000} h={760} rot="ほかの作品も英語で" seg={4} />],
          [at("好きな動画を英語で"), <Clipe nome="celular2" w={1000} h={760} rot="好きな動画を英語で" seg={4} />],
          [at("英語の本を原書"), <Clipe nome="estudo" w={1000} h={760} rot="英語の本を原書で" seg={3} />],
        ]} />
      </Meio>
    </Tela>
  );
};

// 5 episodios · todo el mundo estudia, tú entrenas
export const Cinco: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const tr = at("みんなが英語を勉強していて");
  if (f >= tr) return (
    <Tela fundo={FUNDO}>
      <Meio top={420} style={{ gap: 70 }}>
        <div style={{ textAlign: "center" }}>
          <Rotulo cor={CINZA} size={36}>みんな</Rotulo>
          <Giga size={160} cor={CINZA} style={{ marginTop: 16 }}><Riscado d={at("そのせいで行き詰まって")} h={16}>勉強</Riscado></Giga>
          <Reveal d={at("そのせいで行き詰まって")}><Sub size={56} cor={CINZA} style={{ marginTop: 14 }}>だから行き詰まる</Sub></Reveal>
        </div>
        <Pop d={at("あなたは本当の意味で")}>
          <div style={{ textAlign: "center" }}>
            <Rotulo cor="#fff" size={36}>あなた</Rotulo>
            <Giga size={170} cor={VERM} style={{ marginTop: 16 }}>トレーニング</Giga>
          </div>
        </Pop>
        <Reveal d={at("頭のなかの和訳を終わりに")}><Sub size={60}>和訳なしで<B>スラスラ</B>話す</Sub></Reveal>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={360} style={{ gap: 0 }}>
        <Rotulo cor="#fff" size={36}>たった</Rotulo>
        <Giga size={760} cor="#fff" style={{ lineHeight: 0.92 }}>5</Giga>
        <Giga size={170} cor="#fff">話だけで</Giga>
        <Reveal d={at("これまで見たことのないレベル")}><Sub size={64} cor="#fff" style={{ marginTop: 44 }}><B>見たことのないレベル</B>へ</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// los alumnos se ríen (la primera frase es AVATAR)
export const Risada: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="フルーエンシー・ルートでは" top={150}>
        <Slot itens={[[0, <TK t="生徒さんが *笑い出す*" d={0} size={112} />], [at("だから私たちのトレーニングでは"), <Titulo size={112}><span style={{ color: VERM }}>最初の目標</span></Titulo>]]} />
      </Cabeca>
      <Meio top={520}><Clipe nome="rindo" w={1000} h={720} seg={9} /></Meio>
      <Meio top={1300} style={{ gap: 20 }}>
        <Slot itens={[
          [at("人生で初めて、一話"), <Sub size={62}>「待って…<B>わかる</B>！」</Sub>],
          [at("100パーセント理解している"), <Sub size={62}>最初の一話 · <B cor={VERM}>100%</B> · 字幕なし</Sub>],
          [at("最初の目標にしています"), <Sub size={62}>第1話を<B cor={VERM}>字幕なしで</B></Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// cada episodio se vuelve más fácil
export const Escada5: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="一話ごとに" top={130}>
        <Slot itens={[[0, <TK t="第2話は *ずっとラク*" d={0} size={96} />], [at("三話目は、言うまでも"), <Titulo size={96}>第3話は<span style={{ color: VERM }}>言うまでもなく</span></Titulo>], [at("もう英語のトレーニングをやめたく"), <Titulo size={96}>もう<span style={{ color: VERM }}>やめたくない</span></Titulo>], [at("何もかもがラクになって"), <Titulo size={96}>ラクに、しかも<span style={{ color: VERM }}>楽しく</span></Titulo>]]} />
      </Cabeca>
      <Meio top={560}><EsforcoEps linhas={[{ d: 0, ep: "第1話", v: 1, rot: "大変" }, { d: at("二話目はずっとラク"), ep: "第2話", v: 0.42, rot: "ずっとラク" }, { d: at("三話目は、言うまでも"), ep: "第3話", v: 0.14, rot: "言うまでもなく" }]} /></Meio>
    </Tela>
  );
};

// otra vez el músico: la 1ª canción es la más difícil
export const Musico2: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="ミュージシャンと同じ" top={150}>
        <Slot itens={[
          [0, <TK t="一曲目は *大変*" d={at("最初の一曲は覚える") - 4} size={120} acento={CINZA} />],
          [at("二曲目はずっと楽しく"), <Titulo size={120}>二曲目は<span style={{ color: VERM }}>楽しい</span></Titulo>],
          [at("三曲目はもっと"), <Titulo size={116}>三曲目は<span style={{ color: VERM }}>もっと楽しい</span></Titulo>],
          [at("数分で一曲") - 20, <Titulo size={112}>新しい一曲が<span style={{ color: VERM }}>数分で</span></Titulo>],
          [at("英語でも同じことが"), <Titulo size={116}>英語も<span style={{ color: VERM }}>同じ</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={520}><Clipe nome="violao2" w={1000} h={900} seg={12} /></Meio>
    </Tela>
  );
};

// el episodio nuevo ya viene lleno de lo que entrenaste
const BLOCOS = ["what's up?", "come on", "I don't know", "I have to", "let's go", "why?", "I'm sorry", "it's okay", "no way", "right now", "I swear", "really?"];
export const Blocos: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const cheio = at("前の一話で練習した");
  const salto = at("そこで、スラスラ度");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="コア英語力のおかげで" top={150}>
        <Slot itens={[[0, <TK t="新しい一話には" d={0} size={116} />], [cheio, <Titulo size={110}><span style={{ color: VERM }}>もう知っている</span>言葉</Titulo>], [salto, <Titulo size={110}>一気に<span style={{ color: VERM }}>跳ね上がる</span></Titulo>]]} />
      </Cabeca>
      <Meio top={520}>
        <Painel w={980} pad={40}>
          <Rotulo cor="#fff" size={34} style={{ textAlign: "left", marginBottom: 26 }}>第2話 · 中身</Rotulo>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {BLOCOS.map((b, i) => {
              const novo = i === 5 || i === 10;
              const on = f >= cheio + i * 3 && !novo;
              return <div key={b} style={{ fontFamily: FONTE.sans, fontWeight: 700, fontSize: 56, padding: "16px 28px", borderRadius: 20, background: on ? VERM : "rgba(255,255,255,.07)", color: on ? "#fff" : CINZA, border: "1.5px solid var(--tr)" }}>{b}</div>;
            })}
          </div>
        </Painel>
      </Meio>
      <Meio top={1480} style={{ gap: 18 }}>
        <Slot itens={[
          [at("単語や表現や会話のかたまり"), <Sub size={60}>単語、表現、会話のかたまり</Sub>],
          [at("もうたくさん詰まって"), <div style={{ display: "flex", gap: 30, alignItems: "center" }}><Chip size={50} cor="#fff" fundo={ROXO} borda={ROXO}>練習済み</Chip><Chip size={50} cor={CINZA}>新しい</Chip></div>],
        ]} />
      </Meio>
    </Tela>
  );
};

// cientos de alumnos
export const Centenas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="今のフルーエンシー・ルート" top={130}><TK t="世界中の *何百人もの* 生徒さん" d={0} size={90} /></Cabeca>
      <Meio top={500}><Mapa d={0} pinos={pinosMundo(at("世界中の何百人") - 6, 5)} /></Meio>
      <Meio top={1160}>
        <Slot itens={[
          [at("英語の壁を破って"), <Coment user="edwilsontoledo4499" likes={5} size={54} texto={<>独学でギターを覚えました。まさにそのとおり。<B>自分の耳が先生でした。</B></>} />],
          [at("潜在意識にまで"), <Coment user="thimdk6" likes={1} size={62} texto={<>英語だけでなく、<B>学び方そのもののレッスン。</B>素晴らしい！</>} />],
        ]} />
      </Meio>
      <Meio top={1610}><Reveal d={at("英語の壁を破って")}><Rotulo cor={CINZA} size={30}>実際のコメント · 日本語訳</Rotulo></Reveal></Meio>
    </Tela>
  );
};
