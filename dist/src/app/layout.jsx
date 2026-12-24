"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.metadata = void 0;
exports.default = RootLayout;
require("./globals.css");
require("@fortawesome/fontawesome-svg-core/styles.css");
const fontawesome_svg_core_1 = require("@fortawesome/fontawesome-svg-core");
fontawesome_svg_core_1.config.autoAddCss = false;
exports.metadata = {
    title: "Taimoor Jabran - Senior Software Engineer Portfolio",
    description: "Portfolio of Taimoor Jabran, a Senior Software Engineer with 6+ years of experience building scalable web applications and AI-driven solutions.",
};
function RootLayout({ children, }) {
    return (<html lang="en">
      <head>
        <link rel="stylesheet" href="https://geists.vercel.app/font.css"/>
      </head>
      <body suppressHydrationWarning className={`antialiased`}>
        {children}
      </body>
    </html>);
}
