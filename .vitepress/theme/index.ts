import type { Theme } from "vitepress";
import Md3Theme from "@vaam-apps/vitepress-md3";
import { theme as openapiTheme, useOpenapi } from "vitepress-openapi/client";
import "vitepress-openapi/dist/style.css";
import DsPicture from "../../sources/adam-system/docs/.vitepress/theme/DsPicture.vue";
import { Layout } from "./mermaid";
import "virtual:group-icons.css";
import "./extras.css";
import "./datasheet.css";

const theme: Theme = {
  ...Md3Theme,
  Layout,
  async enhanceApp(ctx) {
    await Md3Theme.enhanceApp?.(ctx);
    // No "Try it out": the site is not a client of any deployment. Each API page loads its own contract.
    useOpenapi({ config: { operation: { hiddenSlots: ["playground"] } } });
    await openapiTheme.enhanceApp?.(ctx);
    ctx.app.component("DsPicture", DsPicture);
  },
};

export default theme;
