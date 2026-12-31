import tailwind from "@tailwindcss/vite";
import {defineConfig} from "vite";
import {readFileSync,writeFileSync} from "node:fs";
import {join} from "node:path";
import {createHash} from "node:crypto";

export default defineConfig(({mode})=>({
  plugins:[tailwind(), mode==="pages" && {
    name:"atlas-offline",
    transformIndexHtml:{order:"pre",handler:html=>html.replace("/main.tsx","/pages.tsx")},
    writeBundle({dir},bundle){
      if(!dir) throw Error("Diretório de saída ausente");
      const files=[...Object.keys(bundle).filter(f=>/\.(html|js|css|woff2?)$/.test(f)),
        "192.png","512.png","manifest.webmanifest","night.svg","zanetti.svg"];
      const hash=createHash("sha256");
      for(const f of files) hash.update(f).update(readFileSync(join(dir,f)));
      writeFileSync(join(dir,"sw.js"),
        "const files="+JSON.stringify(files)+", version='"+hash.digest("hex")+"';\n"+
        readFileSync("offline.js","utf8"));
    }
  }],
  server:{fs:{deny:["**/.env*","**/*.pem","**/*.crt","**/.git/**","**/private/**","**/*.sql","**/propostas.json","**/pesquisa.json","**/era-ouro.json"]}}
}));
