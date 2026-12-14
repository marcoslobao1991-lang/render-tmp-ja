// LOTTO 4: GARANZIE + CHIUSURA (VSL Friends IT). Le frasi "E adesso lascia che ti dica una cosa…", "Adesso la decisione è tua." e "È tutto. A presto!" sono AVATAR.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, FUNDO_VERDE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Traco, Celular, Chave, useLin } from "./tema";
import { useTx, ROXO, useAt, TK, Chip, Giga, Cabeca, Meio, Sub, Painel, Botao, Item, Selo, AppSeries, VERM, CINZA } from "./kit";
import { PRECO } from "./preco";

const B: React.FC<{ children: React.ReactNode; cor?: string }> = ({ children, cor = "#fff" }) => { const { tx } = useTx(); return <span style={{ color: tx(cor), fontWeight: 800 }}>{children}</span>; };
const USD = `${PRECO}円`;

// lo que poca gente tiene el valor de ofrecer: salir del estancamiento, riesgo cero
export const Coragem: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const mis = at("フルーエンシー・ルートの使命");
  const dois = at("あなたのリスクをゼロに");
  const sai = at("今度こそ壁を破って");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="フルーエンシー・ルート" top={150}>
        <Slot itens={[[0, <TK t="ほかでは なかなか *言えないこと*" d={0} size={100} />], [mis, <Titulo size={108}><span style={{ color: VERM }}>行き詰まり</span>から抜け出す</Titulo>], [at("英語が脳の自動操縦"), <Titulo size={108}>英語が<span style={{ color: VERM }}>自動操縦</span>に</Titulo>], [dois, <Titulo size={116}>リスクは<span style={{ color: VERM }}>ゼロ</span></Titulo>], [at("二つの保証をつけ"), <Titulo size={116}><span style={{ color: VERM }}>2つ</span>の保証</Titulo>]]} />
      </Cabeca>
      {f < dois ? (
        <div style={{ position: "absolute", left: 90, top: 640, width: 900, height: 600 }}>
          <Traco d={mis} dur={24} w={16} cor={CINZA} path="M0,460 L470,460" />
          <Traco d={sai} dur={26} w={16} cor={VERM} path="M470,460 C600,460 700,300 900,40" />
          <Reveal d={mis + 10} style={{ position: "absolute", left: 0, top: 500 }}><Rotulo cor={CINZA} size={36}>行き詰まり</Rotulo></Reveal>
          <Reveal d={sai + 10} style={{ position: "absolute", right: 0, top: -70 }}><Chip size={56} cor="#fff" fundo={ROXO} borda={ROXO}>突破</Chip></Reveal>
        </div>
      ) : (
        <Meio top={600} style={{ gap: 10 }}>
          <Rotulo cor={CINZA} size={38}>あなたのリスク</Rotulo>
          <Pop d={at("ゼロにする、二つ")} from={0.7}><Giga size={640} style={{ lineHeight: 0.95 }}>0</Giga></Pop>
        </Meio>
      )}
    </Tela>
  );
};

// garanzia 1: 30 giorni incondizionata
export const G7: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const como = at("今日入って");
  const se = at("そして30日以内");
  const volta = at("返金を申請するだけで、お金");
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="ひとつ目の保証" rotCor="#fff" top={150}>
        <Slot itens={[[0, <TK t="無条件" d={at("無条件保証です")} size={130} acento="#fff" />], [como, <Titulo size={110}>全部試せる</Titulo>], [se, <Titulo size={110}>合わなかったら？</Titulo>], [volta, <Titulo size={110}>お金が戻ってくる</Titulo>]]} />
      </Cabeca>
      <Meio top={500}>
        {f < volta ? <Selo n={30} rot="日間" d={at("30日間の無条件") - 6} /> : <Pop d={volta} from={0.8}><Giga size={330} cor="#fff" style={{ marginTop: 130 }}>100%</Giga></Pop>}
      </Meio>
      <Meio top={1200}>
        <Slot itens={[
          [como, <Sub size={70} cor="#fff">今日入って</Sub>],
          [at("レッスンを見て"), <Sub size={70} cor="#fff">レッスンを見る</Sub>],
          [at("集中トレーニングを知って"), <Sub size={70} cor="#fff">集中トレーニングを知る</Sub>],
          [at("アプリに入って"), <Sub size={70} cor="#fff">アプリに入る</Sub>],
          [at("トレーニングを始めて"), <Sub size={70} cor="#fff">トレーニングを始める</Sub>],
          [se, <Sub size={66} cor="#fff">自分には合わない</Sub>],
          [at("教え方が好きじゃない"), <Sub size={66} cor="#fff">教え方が好きじゃない</Sub>],
          [at("効果が出そうにない"), <Sub size={66} cor="#fff">効果が出そうにない</Sub>],
          [at("そのお金でピザ"), <Sub size={66} cor="#fff"><B>ピザ</B>を食べればよかった</Sub>],
          [volta, <Sub size={70} cor="#fff">お金が戻ってきます</Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};
export const SemPergunta: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const hm = at("Hotmart のページに入って");
  const um = at("返金を申請するだけです");
  const f = useCurrentFrame();
  return (
    <Tela fundo={FUNDO}>
      <Meio top={330} style={{ gap: 36 }}>
        {[["質問なし", at("質問もなし")], ["面倒な書類なし", at("面倒な書類もなし")], ["理由の説明なし", at("誰かに理由を説明")]].map(([tx, d]) => <Pop key={tx as string} d={d as number} from={0.9}><Giga size={116} style={{ lineHeight: 1.2 }}>{tx}</Giga></Pop>)}
      </Meio>
      <Meio top={1060} style={{ gap: 30 }}>
        <Reveal d={hm}><Rotulo cor={CINZA} size={36}>Hotmart のページで</Rotulo></Reveal>
        <Reveal d={hm}><div style={{ width: 860, textAlign: "center", fontFamily: FONTE.tit, fontWeight: 700, fontSize: 66, color: "var(--tx)", border: `3px solid ${f >= um ? VERM : "var(--tr)"}`, background: f >= um ? VERM : "transparent", borderRadius: 30, padding: "40px 0" }}>返金を申請する</div></Reveal>
        <Reveal d={um}><Sub size={64}><B cor={VERM}>申請するだけ</B></Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// garanzia 2: 90 giorni di applicazione
export const G90: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="ふたつ目の保証" rotCor="#fff" top={150}>
        <Slot itens={[[0, <TK t="それだけでは *ありません*" d={0} size={104} acento="#fff" />], [at("リスクをゼロにして、私たちが"), <Titulo size={110}>リスクはゼロ</Titulo>], [at("それが、ふたつ目の保証"), <Titulo size={116}>延長保証</Titulo>], [at("システムを実際に使った"), <Titulo size={104}>実際に使った人へ</Titulo>]]} />
      </Cabeca>
      <Meio top={520}><Selo n={90} rot="日間" d={at("90日間の延長保証です") - 8} size={640} /></Meio>
      <Meio top={1250}>
        <Slot itens={[
          [at("あなたの成功にどれだけ"), <Sub size={66} cor="#fff"><B>あなたの成功</B>に本気です</Sub>],
          [at("システムを実際に使った"), <Sub size={66} cor="#fff"><B>実際に使った人</B>のための保証</Sub>],
          [at("私たちはさらにその先"), <Sub size={70} cor="#fff"><B>さらにその先</B>まで一緒に</Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};
export const G90cond: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const mesmo = at("それでも90日以内に");
  const dev = at("私たちに連絡を");
  if (f >= dev) return (
    <Tela fundo={FUNDO_VERDE}>
      <Meio top={480} style={{ gap: 40 }}>
        <Rotulo cor="#fff" size={38}>ご連絡だけで</Rotulo>
        <Giga size={150} cor="#fff" style={{ lineHeight: 1.25 }}>全額<br />お返しします</Giga>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot={f >= mesmo ? "90日以内に感じられなかったら" : "あなたがすること"} top={150}>
        <Slot itens={[[0, <TK t="トレーニングを *続ける*" d={0} size={108} />], [mesmo, <Titulo size={112}>この<span style={{ color: VERM }}>4つの成果</span></Titulo>]]} />
      </Cabeca>
      <Meio top={560} style={{ gap: 24 }}>
        {f < mesmo ? (
          <>
            <Item d={at("集中トレーニングに沿って")} size={60}>集中トレーニングに沿って進む</Item>
            <Item d={at("お渡しするステップを")} size={60}>ステップを実践する</Item>
            <Item d={at("耳と口を続けて")} size={60}>耳と口を続けて鍛える</Item>
          </>
        ) : (
          <>
            <Item d={at("耳が驚くほど")} size={58}>耳が<B cor={VERM}>驚くほど</B>良くなった</Item>
            <Item d={at("字幕なしでドラマが")} size={58}><B cor={VERM}>字幕なし</B>でドラマがわかる</Item>
            <Item d={at("初めてのスピーチを")} size={58}>初めての<B cor={VERM}>スピーチ</B>を100%理解</Item>
            <Item d={at("話すほうもずっと")} size={58}>話すのも<B cor={VERM}>ずっと自然に</B></Item>
          </>
        )}
      </Meio>
    </Tela>
  );
};
export const Risco: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="続ける意味がないもの" top={150}><TK t="本当の成果を *くれないもの*" d={0} size={104} /></Cabeca>
      <Meio top={640} style={{ gap: 44 }}>
        <Pop d={at("あなたが壁を破って成長")} from={0.9}><Painel w={940} pad={56} style={{ border: `3px solid ${VERM}` }}><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 92, letterSpacing: -2, lineHeight: 1.25, color: "var(--tx)", textAlign: "center" }}>あなたが<br /><span style={{ color: VERM }}>壁を破る</span>か</div></Painel></Pop>
        <Pop d={at("それとも、私たちが")} from={0.9}><Painel w={940} pad={56}><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 92, letterSpacing: -2, lineHeight: 1.25, color: "var(--tx)", textAlign: "center" }}><span style={{ color: VERM }}>私たち</span>が<br />リスクを背負うか</div></Painel></Pop>
      </Meio>
    </Tela>
  );
};
export const Recap: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const melhor = at("何よりいいのは、このメソッド");
  if (f >= melhor) return (
    <Tela fundo={FUNDO_VERDE}>
      <Meio top={430} style={{ gap: 20 }}>
        <Rotulo cor="#fff" size={38}>今すぐ始められます</Rotulo>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: 18, whiteSpace: "nowrap" }}><Giga size={290} cor="#fff" style={{ lineHeight: 1.1 }}>{PRECO}</Giga><span style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 116, color: "#fff", marginTop: 130 }}>円</span></div>
        <Reveal d={at("笑ってしまうような")}><Sub size={66} cor="#fff" style={{ maxWidth: 900 }}><B>このメソッドの価値</B>に比べたら、笑ってしまう金額</Sub></Reveal>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="まとめると" rotCor="#fff" top={150}><TK t="2つの 保証" d={0} size={130} acento="#fff" /></Cabeca>
      <div style={{ position: "absolute", left: 50, top: 560, display: "flex", gap: 40 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}><Selo n={30} rot="日間" d={at("30日間の全額保証")} size={470} /><Reveal d={at("何の心配もなく始め")}><Sub size={52} cor="#fff" style={{ maxWidth: 460 }}><B>何の心配もなく</B>始める</Sub></Reveal></div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}><Selo n={90} rot="日間" d={at("90日間の延長保証。何より")} size={470} /><Reveal d={at("そして、実践して成果")}><Sub size={52} cor="#fff" style={{ maxWidth: 460 }}><B>実践して</B>成果を感じる</Sub></Reveal></div>
      </div>
    </Tela>
  );
};

// cuando yo cambié el enfoque a ENTRENAR, todo cambió
export const ViraChave: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const vira = at("すべてが変わりました");
  const on = useLin(vira, 8);
  return (
    <Tela fundo={f >= vira + 4 ? FUNDO_QUENTE : FUNDO}>
      <Cabeca rot="私が意識を切り替えたのは" rotCor={f >= vira + 4 ? "#fff" : CINZA} top={150}>
        <Slot itens={[[0, <TK t="トレーニング" d={0} size={150} acento="#fff" />], [vira, <Titulo size={116}>すべてが変わった</Titulo>], [at("そして今日、あなたにも"), <Titulo size={112}>今度はあなたの番</Titulo>]]} />
      </Cabeca>
      <Meio top={600} style={{ gap: 60 }}>
        <Slot itens={[[at("耳を鍛えて、口"), <Chip size={78}>耳</Chip>], [at("口を鍛えて、英語"), <Chip size={78}>口</Chip>], [at("英語の核を鍛えた"), <Chip size={78}>英語の核</Chip>], [vira, <span />]]} />
        <Chave on={on} w={620} corOn="#fff" />
        <Reveal d={at("その変化を起こす")}><Sub size={70} cor="#fff">あなたにも<B>この変化</B>を</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// la decisión: un año más dando vueltas, o entrenar de la manera correcta hoy
export const Decisao: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const ou = at("それとも、フルーエンシー");
  const ang = (f / 46) * Math.PI * 2;
  if (f >= ou) return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={400} style={{ gap: 40 }}>
        <Rotulo cor="#fff" size={38}>それとも、フルーエンシー・ルートで</Rotulo>
        <Giga size={150} cor="#fff" style={{ lineHeight: 1.25 }}>正しい<br />やり方で</Giga>
        <Pop d={at("今日から正しい")} from={0.8}><Chip size={110} cor="#1A0F3D" fundo="#fff" borda="#fff">今日から</Chip></Pop>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="ここから先" top={150}><TK t="決めるのは *あなた*" d={0} size={124} /></Cabeca>
      <Meio top={560}>
        <div style={{ position: "relative", width: 560, height: 560 }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "14px solid var(--tr)" }} />
          <div style={{ position: "absolute", left: 280 + Math.cos(ang) * 273 - 34, top: 280 + Math.sin(ang) * 273 - 34, width: 68, height: 68, borderRadius: "50%", background: CINZA }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 44, letterSpacing: 4, color: CINZA, textAlign: "center" }}>ぐるぐる<br />回る</div>
        </div>
      </Meio>
      <Meio top={1220}>
        <Slot itens={[
          [at("この動画を閉じて"), <Sub size={66} cor={CINZA}>今のまま続ける</Sub>],
          [at("あちこちで少しずつ"), <Sub size={66} cor={CINZA}>あちこちで<B>コツを拾う</B></Sub>],
          [at("また別の講座を"), <Sub size={66} cor={CINZA}>また別の<B>講座</B></Sub>],
          [at("また一冊本を"), <Sub size={66} cor={CINZA}>また一冊の<B>本</B></Sub>],
          [at("もう一年、同じところ"), <Sub size={72} cor="#fff">もう<B cor={VERM}>一年</B>、同じところを回る</Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// todo está listo: el app esperando + botón; después de la despedida (AVATAR), el cierre
export const Pronto: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const fimD = at("以上です。それでは");
  if (f >= fimD) return (
    <Tela fundo={FUNDO}>
      <Meio top={380} style={{ gap: 54 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}><Img src={staticFile("img/logo.png")} style={{ width: 300, objectFit: "contain" }} /><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 72, letterSpacing: -2, color: "var(--tx)" }}>フルーエンシー・ルート</div></div>
        <Giga size={120} style={{ lineHeight: 1.25 }}>なかで<span style={{ color: VERM }}>お会いしましょう</span></Giga>
        <Botao />
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="フルーエンシー・ルート" top={120}>
        <Slot itens={[[0, <TK t="準備は *できています*" d={0} size={112} />], [at("すべてが、あなたを待って"), <Titulo size={112}>あなたを<span style={{ color: VERM }}>待っています</span></Titulo>], [at("あとは下のボタンを"), <Titulo size={104}>下の<span style={{ color: VERM }}>ボタン</span>を押す</Titulo>], [at("そして次に私がここで"), <Titulo size={100}>次の物語は<span style={{ color: VERM }}>あなたのもの</span>かも</Titulo>]]} />
      </Cabeca>
      <Meio top={450}><Celular w={540} seco><AppSeries d={0} /></Celular></Meio>
      <Meio top={1480}><Reveal d={at("あとは下のボタンを")}><Botao w={860} seta={false} /></Reveal></Meio>
    </Tela>
  );
};
