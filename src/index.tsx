import React from "react";
import { Composition, registerRoot } from "remotion";
import * as A from "./friends-ja-p19800/FriendsLatam";
import * as B from "./friends-ja-p29800/FriendsLatam";

const Root: React.FC = () => (
  <>
    <Composition id="FriendsJaP19800" component={A.FriendsLatam} durationInFrames={A.FL_DUR} fps={A.FL_FPS} width={1080} height={1920} defaultProps={A.FL_DEFAULTS} />
    <Composition id="FriendsJaP29800" component={B.FriendsLatam} durationInFrames={B.FL_DUR} fps={B.FL_FPS} width={1080} height={1920} defaultProps={B.FL_DEFAULTS} />
  </>
);
registerRoot(Root);
