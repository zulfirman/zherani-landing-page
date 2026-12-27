import type { MascotPose } from "./poses";
import { POSES } from "./poses";

/** Struk or Nota in one pose. Always decoration: what they say is in the text. */
export const Mascot = (props: {
  pose: MascotPose;
  class?: string;
  hidden?: boolean;
}) => (
  <div
    class={["mas", props.class]}
    hidden={props.hidden}
    dangerouslySetInnerHTML={POSES[props.pose]}
  />
);
