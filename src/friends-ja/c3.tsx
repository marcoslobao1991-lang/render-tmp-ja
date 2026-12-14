// LOTTO 3: PROVA + OFFERTA (VSL Friends IT): allenamento, app (orecchio e parlato), prezzo 97 €, fasi.
// Base: netflix-trick/c3.tsx. El app aparece RECREADO en código (AppOuvido/AppFala/AppSeries en español, serie Friends) dentro del iPhone: la grabación real tiene la interfaz en portugués.
import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, FUNDO_VERDE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Traco, Celular, useLin, useNa } from "./tema";
import { useTx, ROXO, useAt, TK, Player, Clipe, Chip, Giga, Riscado, Barra, Cabeca, Meio, Sub, Coment, Painel, AudioMsg, Botao, Item, AppOuvido, AppFala, AppSeries, SERIES, VERM, VERDE, CINZA } from "./kit";
import { ALUNO } from "./legenda";
import { INS } from "./cortes";
import { PRECO } from "./preco";

const B: React.FC<{ children: React.ReactNode; cor?: string }> = ({ children, cor = "#fff" }) => { const { tx } = useTx(); return <span style={{ color: tx(cor), fontWeight: 800 }}>{children}</span>; };
const USD = `${PRECO}円`;
// iPhone con el app: troca de tela en cada palabra (corte seco, sin animar de nuevo)
const Tel: React.FC<{ w?: number; children: React.ReactNode }> = ({ w = 560, children }) => <Celular w={w} seco>{children}</Celular>;

// el audio REAL del alumno (portugués, subtítulo grande en español). La frase "Mira lo que este alumno…" es AVATAR.
export const Aluno: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const na = useNa(de);
  const f = useCurrentFrame();
  const ini = na(INS[0]), fim = na(INS[1]);
  const p = interpolate(f, [ini, fim], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const toca = f >= ini && f < fim;
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="集中トレーニングのあと" top={150}>
        <Slot itens={[[0, <TK t="生徒さんの声" d={0} size={100} />], [ini, <Titulo size={100}>生徒さんの声</Titulo>]]} />
      </Cabeca>
      <Meio top={560}><AudioMsg p={p} tocando={toca} /></Meio>
      <Meio top={960} style={{ gap: 22 }}>
        {f < ini ? (
          <>
            <Reveal d={0}><Chip size={58}>アメリカ在住</Chip></Reveal>
            <Reveal d={10}><Chip size={58}>対面レッスン</Chip></Reveal>
          </>
        ) : (
          <div style={{ width: 980, minHeight: 420, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Slot itens={ALUNO.map(([a, , tx]) => [na(a), <div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 100, lineHeight: 1.06, letterSpacing: -4, color: "var(--tx)", textAlign: "center", textWrap: "balance" } as React.CSSProperties}>“{tx}”</div>] as [number, React.ReactNode])} />
          </div>
        )}
      </Meio>
      {f >= ini && <Meio top={1480}><Rotulo cor={CINZA} size={32}>実際の音声 · 日本語訳</Rotulo></Meio>}
    </Tela>
  );
};

// es solo un ejemplo
export const Exemplo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="生徒さんから" top={150}>
        <Slot itens={[[0, <TK t="届く *メッセージ*" d={0} size={112} />], [at("そしてこれは、あなたにも"), <Titulo size={112}><span style={{ color: VERM }}>あなたにも</span>起こりうる</Titulo>]]} />
      </Cabeca>
      <Meio top={640}>
        <Slot itens={[
          [0, <Coment user="cristina_b123santos" likes={4} size={62} texto={<>語学の身につけ方について、今まで見たなかで最高の動画。<B>本当にそのとおり。</B></>} />],
          [at("生徒さんたちから届く"), <Coment user="alexandredantas89" likes={1} size={66} texto={<>私も同じやり方で身につけました！このやり方は<B>とてもよく効きました。</B></>} />],
          [at("そしてこれは、あなたにも") + 20, <Coment user="celsorocha514" likes={4} size={66} texto={<>すばらしい。映画で覚えたことは<B>一度も忘れていません。</B></>} />],
        ]} />
      </Meio>
      <Meio top={1380}><Rotulo cor={CINZA} size={32}>実際のコメント · 日本語訳</Rotulo></Meio>
    </Tela>
  );
};

// qué esperar del entrenamiento
export const OQue: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={470} style={{ gap: 50 }}>
        <Rotulo cor="#fff" size={36}>こう思っているかもしれません</Rotulo>
        <Pop d={at("なるほど。じゃあ") - 4} from={0.85}><Giga size={150} cor="#fff" style={{ lineHeight: 1.25 }}>自分は<br />どうなれる？</Giga></Pop>
        <Reveal d={at("フルーエンシー・ルートのトレーニングで")}><Sub size={66} cor="#fff"><span style={{ whiteSpace: "nowrap" }}><B>フルーエンシー・ルート</B>の</span>トレーニングで</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// una meta clara: los 5 primeros episodios y discursos
export const MetaClara: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const cinco = at("五つのエピソード");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="まず" top={150}>
        <Slot itens={[[0, <TK t="はっきりした *本物の目標*" d={0} size={108} />], [at("しかも成長を毎日"), <Titulo size={108}><span style={{ color: VERM }}>毎日感じる</span>成長</Titulo>], [cinco, <Titulo size={104}><span style={{ color: VERM }}>5つのエピソード</span>とスピーチ</Titulo>], [at("そこを越えると、あなたの耳"), <Titulo size={104}>耳はもう<span style={{ color: VERM }}>元には戻らない</span></Titulo>]]} />
      </Cabeca>
      <Meio top={600}>
        <div style={{ display: "flex", gap: 20 }}>
          {[1, 2, 3, 4, 5].map((n) => {
            const d = cinco + (n - 1) * 6;
            const on = f >= d;
            return (
              <div key={n} style={{ width: 176, height: 300, borderRadius: 26, background: on ? VERM : "#15171C", border: `1.5px solid ${on ? VERM : "var(--tr)"}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 40, letterSpacing: 3, color: on ? "#fff" : CINZA }}>話</div>
                <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 150, lineHeight: 0.9, color: on ? "#fff" : CINZA }}>{n}</div>
              </div>
            );
          })}
        </div>
      </Meio>
      <Meio top={1010} style={{ gap: 26 }}>
        <Reveal d={at("字幕なしの英語で")}><Chip size={66} cor="#fff" fundo={ROXO} borda={ROXO}>字幕なしの英語で</Chip></Reveal>
        <Reveal d={at("100パーセント理解できる")}><Chip size={66}>100%理解する</Chip></Reveal>
      </Meio>
    </Tela>
  );
};

// y es solo el comienzo: series, discursos, bloques
const CartaoSerie: React.FC<{ fundo: string; nome: string }> = ({ fundo, nome }) => (
  <div style={{ position: "relative", width: 1000, height: 250, borderRadius: 30, overflow: "hidden", background: "#000", boxShadow: "0 0 0 1.5px rgba(255,255,255,.14)" }}>
    <Img src={staticFile(`img/${fundo}.jpg`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,.85), rgba(0,0,0,.1) 78%)" }} />
    <div style={{ position: "absolute", left: 44, bottom: 40, fontFamily: FONTE.tit, fontWeight: 800, fontSize: 80, letterSpacing: -3, color: "#fff" }}>{nome}</div>
    <div style={{ position: "absolute", left: 46, top: 38, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 30, letterSpacing: 3, color: "rgba(255,255,255,.85)" }}>全シーズン</div>
  </div>
);
export const Conteudo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const sr = at("いくつものドラマの全シーズン");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="これは始まりにすぎません" top={150}>
        <Slot itens={[
          [0, <TK t="トレーニングは *終わらない*" d={0} size={104} />],
          [sr, <Titulo size={106}>ドラマの<span style={{ color: VERM }}>全シーズン</span></Titulo>],
          [at("そのまま練習できるスピーチ"), <Titulo size={110}>スピーチ<span style={{ color: VERM }}>全編</span></Titulo>],
          [at("核になる英語のかたまり"), <Titulo size={106}><span style={{ color: VERM }}>核になる</span>英語のかたまり</Titulo>],
          [at("コア英語力への道を最短"), <Titulo size={104}>コア英語力へ<span style={{ color: VERM }}>最短で</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={560}>
        <Slot itens={[
          [0, <Player clip="c0" ini={6} w={1000} barra={null} />],
          [sr, (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
              <div style={{ display: "flex", gap: 24 }}>
                {SERIES.map(([img, nome], i) => <Pop key={nome} d={sr + i * 6} from={0.85}><div style={{ width: 310, height: 465, borderRadius: 24, overflow: "hidden", boxShadow: "0 30px 60px -24px rgba(0,0,0,.6)", transform: `rotate(${(i - 1) * 2}deg)` }}><Img src={staticFile(`img/${img}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div></Pop>)}
              </div>
              <Pop d={sr + 20}><Chip size={56} cor="#fff" fundo={ROXO} borda={ROXO}>全シーズン</Chip></Pop>
            </div>
          )],
          [at("そのまま練習できるスピーチ"), <Clipe nome="discurso" w={1000} h={760} rot="そのまま練習できる" seg={4} />],
          [at("核になる英語のかたまり"), (
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, width: 980 }}>
              {["what's up?", "I have to", "let's go", "come on", "no way", "the thing is", "really?", "right now"].map((b) => <Chip key={b} size={70}>{b}</Chip>)}
            </div>
          )],
        ]} />
      </Meio>
    </Tela>
  );
};

// todo dentro del app: el APP HACIENDO (repetición, repaso, guion EN/ES, audios, clases, organizado)
export const AppEntrega: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const cont = at("何度も繰り返す教材"), esp = at("間隔をあけて復習"), gui = at("英語と日本語の完全"), es = at("完全な台本"), aud = at("トレーニング用の音声"), cls = at("そして、もっとわかりやすく"), org = at("何よりいいのは、全部が");
  const tela = f >= org ? <AppSeries d={org} /> : f >= cls ? <AppSeries d={cls} /> : f >= aud ? <AppOuvido clip="c4" d={aud} n={6} ouvido={6} nota={3} /> : f >= es ? <AppOuvido clip="c1" d={gui} n={2} ouvido={2} modo="en" /> : f >= gui ? <AppOuvido clip="c1" d={gui} n={2} ouvido={2} modo="es" /> : f >= esp ? <AppOuvido clip="c2" d={esp} n={3} ouvido={3} nota={2} /> : f >= cont ? <AppOuvido clip="c1" d={cont} n={1} /> : <AppSeries d={0} />;
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="フルーエンシー・ルートのアプリ" top={130}>
        <Slot itens={[
          [0, <TK t="全部 *ひとつのアプリに*" d={0} size={104} />],
          [cont, <Titulo size={100}><span style={{ color: VERM }}>何度も</span>繰り返す</Titulo>],
          [esp, <Titulo size={100}><span style={{ color: VERM }}>間隔をあけて</span>復習</Titulo>],
          [gui, <Titulo size={100}><span style={{ color: VERM }}>英語と日本語</span>の台本</Titulo>],
          [aud, <Titulo size={100}><span style={{ color: VERM }}>練習用</span>の音声</Titulo>],
          [cls, <Titulo size={100}><span style={{ color: VERM }}>補足</span>レッスン</Titulo>],
          [org, <Titulo size={100}>順番に、<span style={{ color: VERM }}>遠回りなし</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={420}><Tel>{tela}</Tel></Meio>
    </Tela>
  );
};

// el plan de vuelo: cruzaste la línea, no se detiene
export const PlanoVoo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const cruza = at("その線を越えた");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="これが、あなたの" top={150}><TK t="コア英語力までの *飛行計画*" d={0} size={104} /></Cabeca>
      <div style={{ position: "absolute", left: 80, top: 560, width: 920, height: 760 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, borderTop: "5px dashed var(--tr)" }} />
        <div style={{ position: "absolute", right: 0, top: 236, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 38, letterSpacing: 3, color: "var(--tx)" }}>コア英語力</div>
        <div style={{ position: "absolute", left: 0, bottom: -60, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 38, letterSpacing: 3, color: CINZA }}>今日</div>
        <Traco d={6} dur={cruza - 6} w={16} cor={VERM} path="M0,740 C260,730 420,600 560,360 S760,60 900,10" />
        <Pop d={cruza} style={{ position: "absolute", left: 540, top: 260 }}><div style={{ width: 80, height: 80, borderRadius: "50%", background: "#fff", border: `12px solid ${VERM}`, boxSizing: "border-box" }} /></Pop>
      </div>
      <Meio top={1420}><Reveal d={at("もう止まらない成長")}><Sub size={66}><B cor={VERM}>もう止まらない</B>成長のサイクル</Sub></Reveal></Meio>
    </Tela>
  );
};

// entrenamiento de HABLA: graba, compara, nota de la IA por palabra
const FALA: [string, number][] = [["There's", 92], ["nothing", 88], ["to", 95], ["tell,", 64], ["it's", 90], ["just", 86], ["some", 91], ["guy", 70], ["I", 96], ["work", 84], ["with.", 93]];
export const Fala: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const grava = at("自分の声を録音して"), nota = at("AIによる発音フィードバック");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="それだけではありません" top={130}>
        <Slot itens={[
          [0, <TK t="話す練習 *も必要*" d={0} size={100} />],
          [at("だからアプリのなかには"), <Titulo size={98}>発音と<span style={{ color: VERM }}>会話</span></Titulo>],
          [grava, <Titulo size={104}><span style={{ color: VERM }}>自分の声</span>を録音</Titulo>],
          [at("ドラマの本物の声と"), <Titulo size={100}><span style={{ color: VERM }}>本物の声</span>と比べる</Titulo>],
          [nota, <Titulo size={100}><span style={{ color: VERM }}>AI</span>のフィードバック</Titulo>],
          [at("うまくできていて"), <Titulo size={100}><span style={{ color: VERDE }}>うまくできた</span>ところ</Titulo>],
          [at("どこを直せば"), <Titulo size={100}><span style={{ color: "#F5A524" }}>直す</span>ところ</Titulo>],
        ]} />
      </Cabeca>
      <Meio top={440}><Tel w={600}><AppFala clip="c1" d={0} grava={grava} nota={nota} palavras={FALA} /></Tel></Meio>
    </Tela>
  );
};
export const Shadowing: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const um = at("だから、聞く練習と");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="シャドーイング" top={130}>
        <Slot itens={[
          [0, <TK t="同じ *エピソードで*" d={0} size={104} />],
          [um, <Titulo size={104}>お互いを<span style={{ color: VERM }}>助け合う</span></Titulo>],
          [at("しかも全部、どんな会話でも"), <Titulo size={104}>全部<span style={{ color: VERM }}>コア英語</span></Titulo>],
          [at("これが、英語をずっと早く"), <Titulo size={104}><span style={{ color: VERM }}>ずっと早く</span>身につく</Titulo>],
        ]} />
      </Cabeca>
      <div style={{ position: "absolute", left: 40, top: 500, display: "flex", gap: 40, alignItems: "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}><Tel w={480}><AppOuvido clip="c1" d={0} n={1} ouvido={1} modo="es" /></Tel><Rotulo cor="#fff" size={36}>聞く練習</Rotulo></div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}><Tel w={480}><AppFala clip="c1" d={0} grava={10} nota={um} palavras={FALA} /></Tel><Rotulo cor="#fff" size={36}>話す練習</Rotulo></div>
      </div>
    </Tela>
  );
};

// por qué tanta gente sigue estancada durante años
const Caro: React.FC<{ rot: string; valor: string; un?: string; linha: React.ReactNode }> = ({ rot, valor, un, linha }) => (
  <Painel w={980} pad={56}>
    <Rotulo cor={CINZA} size={34} style={{ textAlign: "left" }}>{rot}</Rotulo>
    <div style={{ display: "flex", alignItems: "baseline", gap: 18, margin: "24px 0 20px" }}>
      <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 112, letterSpacing: -5, lineHeight: 1, color: "var(--tx)", whiteSpace: "nowrap" }}>{valor}</div>
      {un && <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 56, color: CINZA }}>{un}</div>}
    </div>
    <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 58, lineHeight: 1.18, color: "var(--tx2)" }}>{linha}</div>
  </Painel>
);
export const Travados: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="まわりを見てください" top={150}>
        <Slot itens={[[0, <TK t="なぜ何年も *行き詰まるのか*" d={0} size={100} />], [at("その人たちの努力が"), <Titulo size={108}><span style={{ color: CINZA }}>努力</span>不足ではない</Titulo>], [at("正しいやり方がなかった"), <Titulo size={108}><span style={{ color: VERM }}>やり方</span>の問題</Titulo>]]} />
      </Cabeca>
      <Meio top={640}>
        <Slot itens={[
          [at("毎月1万円、2万円"), <Caro rot="英会話スクール" valor="1〜2万円" un="／毎月" linha={<><B>何年も</B>通って、役に立たない文法ばかり</>} />],
          [at("毎週新しい内容ばかり"), <Caro rot="対面レッスン" valor="毎週、新しい内容" linha={<><B>基本すら</B>身についていないのに</>} />],
          [at("もっとつらいのは"), <Caro rot="スクールと留学" valor="50〜100万円" linha={<>それでもコーヒーの注文で<B>固まる</B></>} />],
        ]} />
      </Meio>
    </Tela>
  );
};

// podríamos cobrar 3 mil (25/11: o "no vas a pagar 3 mil / 1.500" foi pra Baixa, em c3b.tsx, depois da pilha e do avatar "compromiso")
export const Poderia: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="いただくこともできた金額" top={150}>
        <Slot itens={[
          [0, <TK t="本当に *効果がある* メソッド" d={at("本当に効果があって") - 10} size={100} />],
          [at("英語を話すときに、耳と"), <Titulo size={100}><span style={{ color: VERM }}>耳</span>と<span style={{ color: VERM }}>口</span>で感じる成果</Titulo>],
          [at("それでも、一円も無駄に"), <Titulo size={104}><span style={{ color: VERM }}>一円も</span>無駄にならない</Titulo>],
        ]} />
      </Cabeca>
      <Meio top={640} style={{ gap: 50 }}>
        <Pop d={at("20万円という金額")} from={0.8}><Giga size={170} cor="#fff" style={{ whiteSpace: "nowrap" }}>200,000円</Giga></Pop>
      </Meio>
    </Tela>
  );
};
export const Preco: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const menos = at("ふつうの英会話スクールの");
  const v = useLin(at("そうなんです") + 6, 16);
  return (
    <Tela fundo={FUNDO_VERDE}>
      <Meio top={230} style={{ gap: 10 }}>
        <Rotulo cor="#fff" size={36}>トレーニングすべて</Rotulo>
        <Pop d={at("9800円だけ")} from={0.7}><div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: 14, whiteSpace: "nowrap" }}><Giga size={290} cor="#fff" style={{ lineHeight: 1.1 }}>{PRECO}</Giga><span style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 116, color: "#fff", marginTop: 130 }}>円</span></div></Pop>
        <Reveal d={at("たった一回のお支払い")}><div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 84, letterSpacing: -3, color: "var(--tx)" }}>一回きりのお支払い</div></Reveal>
      </Meio>
      <Meio top={1060} style={{ gap: 26 }}>
        <Reveal d={at("そうなんです")}>
          <div style={{ width: 940, background: "rgba(0,0,0,.28)", borderRadius: 30, padding: "40px 44px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 26 }}>
            {[["英会話スクール 1か月", 1, "1〜2万円", "var(--tr)"], ["このトレーニング 1回だけ", 0.49, USD, "#fff"]].map(([r, w, val, cor]) => (
              <div key={r as string}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTE.sans, fontWeight: 700, fontSize: 42, color: "var(--tx)", marginBottom: 12 }}><span>{r}</span><span style={{ whiteSpace: "nowrap" }}>{val}</span></div>
                <Barra leitura={false} v={(w as number) * v} w={852} h={38} cor={cor as string} fundo="rgba(0,0,0,.25)" />
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal d={menos}><Sub size={56} cor="#fff">ふつうのスクールの<B>一か月分</B>にもならない</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// no estás comprando un curso
export const NaoCurso: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nc = at("あなたは講座を買うわけ");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot={`一回きりの ${USD}`} top={150}><Titulo size={108}>買うのは<Riscado d={nc + 18} h={14}>講座</Riscado>ではない</Titulo></Cabeca>
      <Meio top={620} style={{ gap: 26 }}>
        <Item d={at("英語の目標に届くために")} size={60}>必要な<B cor={VERM}>集中トレーニング</B>を全部</Item>
        <Item d={at("私たちを、あなた専属")} size={60}>あなた専属の<B cor={VERM}>英語パーソナルトレーナー</B></Item>
        <Item d={at("コア英語力が身につくまで")} size={60}><B cor={VERM}>コア英語力</B>が身につくまで寄り添う</Item>
        <Item d={at("しかも全部、あなたの自然な")} size={60}><B cor={VERM}>自然な成長の段階</B>に沿って進む</Item>
      </Meio>
    </Tela>
  );
};

// clic en el botón
export const Clique: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="お申し込み" top={150}><TK t="下の *ボタンを押す*" d={0} size={116} /></Cabeca>
      <Meio top={600} style={{ gap: 40 }}>
        <svg width="140" height="220" viewBox="0 0 70 110" style={{ transform: `translateY(${Math.sin(f / 5) * 14}px)` }}><path d="M35 6v86M8 66l27 30 27-30" fill="none" style={{ stroke: VERM }} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <Botao seta={false} />
      </Meio>
      <Meio top={1190}>
        <Reveal d={at("Hotmart のページに移動")}>
          <Painel w={940} pad={46} style={{ display: "flex", alignItems: "center", gap: 34 }}>
            <svg width="100" height="100" viewBox="0 0 24 24" fill="none" style={{ stroke: "var(--tx)" }} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z" /></svg>
            <div>
              <div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 66, color: "var(--tx)", letterSpacing: -2 }}>お支払いは Hotmart</div>
              <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 44, color: CINZA, marginTop: 8 }}>デジタル商品を扱う、世界最大級のプラットフォーム</div>
            </div>
          </Painel>
        </Reveal>
      </Meio>
    </Tela>
  );
};

// las 3 fases
const Abas: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ display: "flex", gap: 16 }}>
    {[1, 2, 3].map((i) => <div key={i} style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 44, letterSpacing: 3, padding: "16px 36px", borderRadius: 60, background: i === n ? VERM : "rgba(255,255,255,.07)", color: i === n ? "#fff" : CINZA, border: "1.5px solid var(--tr)" }}>フェーズ{i}</div>)}
  </div>
);
export const Fases: React.FC<CP> = () => (
  <Tela fundo={FUNDO_QUENTE}>
    <Meio top={520} style={{ gap: 50 }}>
      <Rotulo cor="#fff" size={36}>今入ると受け取れるもの</Rotulo>
      <Giga size={150} cor="#fff" style={{ lineHeight: 1.25 }}>3つの<br />フェーズ</Giga>
      <Abas n={0} />
    </Meio>
  </Tela>
);
export const Fase1: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const proc = at("スピーチやドラマの会話シーン"), ref = at("アメリカ人は速すぎる");
  return (
    <Tela fundo={FUNDO}>
      <Meio top={110} style={{ gap: 24 }}>
        <Abas n={1} />
        <Slot itens={[[0, <TK t="耳の *トレーニング*" d={0} size={110} />], [proc, <Titulo size={100}><span style={{ color: VERM }}>リスニング</span>の壁を破る</Titulo>], [ref, <Titulo size={96}><span style={{ color: VERM }}>速い</span>と感じなくなるまで</Titulo>]]} />
      </Meio>
      <Meio top={520}><Tel w={560}>{f >= ref ? <AppOuvido clip="c2" d={ref} n={3} ouvido={3} modo="es" /> : f >= proc ? <AppOuvido clip="c1" d={proc} n={1} nota={2} /> : <AppSeries d={0} />}</Tel></Meio>
    </Tela>
  );
};
export const Fase2: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const grava = at("ネイティブの話し方を"), nota = at("リアルタイムで発音を");
  return (
    <Tela fundo={FUNDO}>
      <Meio top={110} style={{ gap: 24 }}>
        <Abas n={2} />
        <Slot itens={[[0, <TK t="話す *トレーニング*" d={0} size={110} />], [at("会話のかたまりで口の"), <Titulo size={100}><span style={{ color: VERM }}>口</span>の壁を破る</Titulo>], [grava, <Titulo size={100}><span style={{ color: VERM }}>ネイティブ</span>をそっくり真似</Titulo>], [at("文がまるごと口から"), <Titulo size={100}>文がまるごと<span style={{ color: VERM }}>自動で</span></Titulo>], [nota, <Titulo size={100}><span style={{ color: VERM }}>AI</span>がリアルタイムで</Titulo>]]} />
      </Meio>
      <Meio top={520}><Tel w={560}><AppFala clip="c1" d={0} grava={grava} nota={nota} palavras={FALA} /></Tel></Meio>
    </Tela>
  );
};
export const Fase3: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nada = at("英語は、勉強しているものという");
  return (
    <Tela fundo={FUNDO}>
      <Meio top={110} style={{ gap: 24 }}>
        <Abas n={3} />
        <Slot itens={[[0, <TK t="英語漬け *への道*" d={0} size={110} />], [at("あなたが本当に好きなもの"), <Titulo size={100}><span style={{ color: VERM }}>好きなもの</span>へ広げる</Titulo>], [at("全部字幕なしで"), <Titulo size={106}>全部<span style={{ color: VERM }}>字幕なし</span></Titulo>], [at("文字どおり好きなもので"), <Titulo size={100}><span style={{ color: VERM }}>毎日の暮らし</span>のなかで</Titulo>], [nada, <Titulo size={86}>もう<Riscado d={nada + 30}>勉強</Riscado>の感じがしない</Titulo>]]} />
      </Meio>
      <Meio top={560}>
        <Slot itens={[
          [0, <Player clip="c3" w={1000} barra={null} />],
          [at("映画、ドラマ、ポッドキャスト"), <Clipe nome="tv" w={1000} h={800} rot="映画" seg={2} />],
          [at("ドラマ、ポッドキャスト"), <Player clip="c0" ini={10} w={1000} tag="ドラマ" barra={null} />],
          [at("ポッドキャスト、全部字幕"), <Clipe nome="fone" w={1000} h={800} rot="ポッドキャスト" seg={3} pos="50% 30%" />],
          [at("文字どおり好きなもので"), <Clipe nome="celular2" w={1000} h={800} rot="好きなもので" seg={8} />],
        ]} />
      </Meio>
    </Tela>
  );
};

// el acceso completo
export const Acesso: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const inc = at("全部込みで");
  if (f >= inc) return (
    <Tela fundo={FUNDO_VERDE}>
      <Meio top={420} style={{ gap: 20 }}>
        <Rotulo cor="#fff" size={38}>全部込みで</Rotulo>
        <Pop d={at("9800円だけ")} from={0.7}><div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: 14, whiteSpace: "nowrap" }}><Giga size={290} cor="#fff" style={{ lineHeight: 1.1 }}>{PRECO}</Giga><span style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 116, color: "#fff", marginTop: 130 }}>円</span></div></Pop>
        <div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 84, letterSpacing: -3, color: "var(--tx)" }}>一回きりのお支払い</div>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="フルーエンシー・ルートのアプリ" top={150}><TK t="アプリへの *フルアクセス*" d={0} size={120} /></Cabeca>
      <Meio top={500} style={{ gap: 22 }}>
        <Item d={at("教材はすべて整理")} size={58}>教材はすべて整理済み</Item>
        <Item d={at("フレンズ、ハーパーボーイズ")} size={62}>フレンズ</Item>
        <Item d={at("ハーパーボーイズ、ママ")} size={62}>ハーパーボーイズ</Item>
        <Item d={at("ママと恋に落ちるまでといった")} size={62}>ママと恋に落ちるまで</Item>
        <Item d={at("さらにAIとつながって")} size={58}><B cor={VERM}>AI</B>とつながる</Item>
      </Meio>
    </Tela>
  );
};
