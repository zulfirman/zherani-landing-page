/// <reference types="vite/client" />

// Image ?jsx (see https://qwik.dev/docs/integrations/image-optimization/#responsive-images)
declare module "*?jsx" {
  const Cmp: import("@builder.io/qwik").FunctionComponent<
    Omit<
      import("@builder.io/qwik").QwikIntrinsicElements["img"],
      "src" | "width" | "height" | "srcSet"
    >
  >;
  export default Cmp;
  export const width: number;
  export const height: number;
  export const srcSet: string;
}
