import React, { useState as use, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { createClient } from "@supabase/supabase-js";
import {
  BookOpen,
  GitCompare,
  ClipboardCheck,
  Images,
  Building2,
  ScrollText,
  Telescope,
  Library,
  Clock,
  Users,
  Network,
  Swords,
  Landmark,
  Map as MapIcon,
  Settings,
  Search,
  LockKeyhole,
  ArrowRight,
  LayoutDashboard,
  LogOut,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  Plus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Papa from "papaparse";
import {
  age,
  historical,
  fields,
  dates,
  kinds,
  ids,
  inside,
  status,
  states,
  parse,
  review,
  norm,
  type Entry,
} from "./core";

import Bible from "./Bible";
const { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key } =
  import.meta.env;
const db =
  url && key
    ? createClient(url, key, {
        auth: { persistSession: false, detectSessionInUrl: false },
      })
    : null;
const publicMode = import.meta.env.MODE === "pages";
if (!publicMode) void import("./style.css");
const local = import.meta.env.MODE === "desktop" || publicMode;
const initialPublic: Entry[] = [{"id":"ab3c73ff-8cc4-53cb-ae5d-5d070c4f42ee","kind":"Personagens","name":"The American Spirit","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"581d1b32-f5de-5ea5-9b27-4d45f217c51c","kind":"Personagens","name":"The Arrow","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Ralph Payne"}},{"id":"93b65917-8e99-5fee-bb45-56f6675aab07","kind":"Personagens","name":"The Black Terror","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Bob Benton"}},{"id":"47e9ec4b-1874-5c23-9906-65a012168d25","kind":"Organizações","name":"The Claw","state":"Proposta","rev":0,"data":{"Descrição":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"708b2b30-35f7-5cc6-a09f-3c16f9eb9f20","kind":"Organizações","name":"The Crusaders","state":"Proposta","rev":0,"data":{"Descrição":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"e12b1fe5-2b5c-5cc9-967f-8181bc630e3c","kind":"Personagens","name":"The Death-Defying 'Devil","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Bart Hill"}},{"id":"81630235-90bc-5aab-ba08-735da40dd453","kind":"Personagens","name":"Dynamic Man","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Bert McQuade"}},{"id":"5c2245c2-d39b-57d4-ba6e-0f6f0933a41a","kind":"Personagens","name":"Dynamic Boy","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"fcb0a7c4-027b-5816-9396-c63c2d68f4ad","kind":"Personagens","name":"Dynamic Woman","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"c8c07d2c-2fd5-511e-bf90-59f731183a5a","kind":"Personagens","name":"Fighting Yank","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Bruce Carter III"}},{"id":"7092fc4c-bab0-5f4f-bd0d-bfc615c585c9","kind":"Personagens","name":"The Flame","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Gary Preston"}},{"id":"714c4bbc-6769-5ac6-9999-99498891e6f3","kind":"Organizações","name":"The F-Troops","state":"Proposta","rev":0,"data":{"Descrição":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"3f4bd3f5-f9d9-5b47-be52-447bb7fa6043","kind":"Personagens","name":"Lady Satan","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"0e75958d-7320-5d41-8d80-fe1d6ddd32c3","kind":"Personagens","name":"Green Lama","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Jethro \"Jet\" Dumont"}},{"id":"815c27e9-84d0-578d-9b06-eb60d055c7df","kind":"Personagens","name":"Hydro","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Bob Blake"}},{"id":"5537cff2-2b46-5751-bf7c-2eae2fe93c98","kind":"Personagens","name":"Masquerade","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Diana Adams"}},{"id":"b4802472-facd-5f66-a35c-8e3ce007ebd9","kind":"Personagens","name":"Mister Face","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Tony Trent"}},{"id":"86f6be8b-ea3f-54c3-8dcc-8d023f4f0652","kind":"Personagens","name":"The Owl","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Nick Terry"}},{"id":"29c8ed52-1586-597c-a39d-ff9aaf079bc6","kind":"Personagens","name":"Pyroman","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Dick Martin"}},{"id":"702d6410-b0fb-524c-b8cb-2f506a7632ed","kind":"Personagens","name":"Samson","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"799f93ea-59d2-5b70-8a26-6cf6b6614ca4","kind":"Personagens","name":"The Scarab","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Amon Khadul"}},{"id":"6dd44efd-34f5-57c4-9b42-e44807d76848","kind":"Organizações","name":"The Supremacy","state":"Proposta","rev":0,"data":{"Descrição":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"4ae3a0ff-94ba-54b9-be06-6af0c55150d8","kind":"Personagens","name":"The Target","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Niles Reed, Dave Brown, and Tom Foster"}},{"id":"573e5596-3a98-5885-9050-791d240f19fc","kind":"Personagens","name":"Woman in Red","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Characters • Versão Dynamite. Origem, direitos e estreia a verificar.","Identidade_civil":"Peggy Allen"}},{"id":"dda07743-5c2c-58a9-9e5a-8a2afa1cbf32","kind":"Personagens","name":"Silver Streak","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 1 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"8790c0ab-dc20-5a8c-96b2-dc4a55da335b","kind":"Personagens","name":"Captain Future","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 1 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"7fdacace-0ba5-5210-908f-95613157cc9c","kind":"Organizações","name":"Targeteers","state":"Proposta","rev":0,"data":{"Descrição":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 1 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"8a2ad94a-10ed-58d0-97e9-08df81559195","kind":"Personagens","name":"Cat (Cat-Man)","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 1 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"cf299329-0646-56bd-9e15-dbef835b715f","kind":"Personagens","name":"Kitten","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 1 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"4e57db07-12df-577d-821e-57306c6b4ca7","kind":"Personagens","name":"Strongman","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 1 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"331459bf-067b-53b0-a0b0-03e18a32e5d1","kind":"Personagens","name":"Major Victory","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 1 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"27999856-a250-5538-808b-604a8fc38962","kind":"Personagens","name":"Green Mask","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 2 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"1db5869d-936e-551b-a6d4-f104cd87a2ac","kind":"Personagens","name":"Domino","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 2 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"7b2b405f-5ea9-5451-ad15-ca2cb6eba19b","kind":"Personagens","name":"U.S. Jones","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 2 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"b962a33b-cbba-58f1-b8c7-9d72bb297e80","kind":"Personagens","name":"Blue Bolt","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 2 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"ee5c1ea0-f322-51a9-9833-0150dc4b4d88","kind":"Personagens","name":"Sub-Zero Man","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 2 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"120e701d-a02b-5423-83c3-28ceb02eb4ea","kind":"Personagens","name":"Captain Battle","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 2 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"76366c47-e751-54aa-8998-1130a7c6a61b","kind":"Personagens","name":"Captain Battle Jr.","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 2 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"53c5d9f8-1e2d-5d7a-89c5-ed61ba0964df","kind":"Personagens","name":"Tim","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 2 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"81ce73aa-a167-5cda-bc6c-2d7d44856f80","kind":"Personagens","name":"Amazing-Man","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 2 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"33ada0f5-9a0a-5847-b1fb-7a6406246bbe","kind":"Personagens","name":"Vulcan","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 2 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"a94da7ae-6413-5bd7-b25c-08b8f7fd44fc","kind":"Personagens","name":"Liberator","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 2 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"d84deb24-2e28-5eb6-a06f-e66680eb51ac","kind":"Personagens","name":"Lash Lightning","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 3 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"eb84a70c-abf2-5cf9-a593-2cf7d9ece2f6","kind":"Personagens","name":"Lightning Girl","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 3 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"171c66e2-5399-5335-85de-ae86ceaa9ec2","kind":"Personagens","name":"Mr. Raven","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 3 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"988a609b-3634-5848-b0b6-88abe5c192fa","kind":"Personagens","name":"Unknown Soldier","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 3 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"a834966c-71b5-5b86-a829-fa3869b15320","kind":"Personagens","name":"Sword","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 3 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"4eee03a9-b04b-52e7-9af3-081f398d6de0","kind":"Personagens","name":"Flag","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 3 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"14f8198e-f1e6-56d4-a7aa-695cede0c71a","kind":"Personagens","name":"American Crusader","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 3 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"c4be0d0b-272a-55f7-9a50-3cdd0fa4128b","kind":"Personagens","name":"American Eagle","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 3 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"1830d38e-4484-548e-950a-3891d293c58c","kind":"Personagens","name":"Skyman","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 3 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"f617ce6b-14d7-58cb-8e8c-baf9bc73cea4","kind":"Personagens","name":"Marvelo","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 3 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"6eca3ae1-cb44-536f-b171-4c039aaace4c","kind":"Personagens","name":"Captain Courageous","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 3 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"106f0127-bdf5-5e01-ab89-142f441b2549","kind":"Personagens","name":"Super-American","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 3 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"29084bd7-45f7-552a-9bce-060d63598f13","kind":"Personagens","name":"Flame Girl","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 4 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"bd827bd0-0c6f-5e38-ac09-d7ce8b6217ae","kind":"Personagens","name":"Big Blue (Blue Beetle)","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 4 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"be70a054-2db4-5082-a273-bb55936d4019","kind":"Personagens","name":"Sparky","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 4 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"833a6fce-ece4-5886-949c-77c603e75ecb","kind":"Personagens","name":"David","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 4 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"79394867-419d-5689-98ca-a5d3fb210e15","kind":"Personagens","name":"V-Man","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 4 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"4d67d2b2-e0fa-5097-af7f-a6de9069c1c5","kind":"Organizações","name":"V-Boys","state":"Proposta","rev":0,"data":{"Descrição":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 4 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"6917f732-5454-5c70-a748-a74df2cab4f1","kind":"Personagens","name":"Cyclone","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 4 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"043522d8-bdd8-5f34-b046-5181f6ff9d8b","kind":"Personagens","name":"Grim Reaper","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 4 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"9b431379-3f6c-552d-b13e-51a3c7c91215","kind":"Personagens","name":"Jack (Yellowjacket)","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 4 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"02c1c453-45d0-5e96-a752-d2c248839c15","kind":"Personagens","name":"Black Venus","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 4 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"9876fb97-a5cd-5d24-930c-a6e21a5458bf","kind":"Personagens","name":"Hood","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 4 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"405a856e-646d-5484-84d7-50d2d686cbfc","kind":"Personagens","name":"Rocketman","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 4 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"9f123314-6112-5cdc-a925-49753125db41","kind":"Personagens","name":"Rocketgirl","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 4 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"c3e0c114-c0dd-5c66-9393-e1e1408acae1","kind":"Personagens","name":"Green Giant","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 5 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"35cf3cd0-9fac-538d-bc40-1bc79ded31f3","kind":"Personagens","name":"Phantasmo","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 5 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"4e6ebc4b-5750-5288-93dc-89e48bf487ab","kind":"Personagens","name":"Boy King","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 5 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"2df681c9-0cbd-5f60-b7d9-57aa5c436117","kind":"Personagens","name":"Giant (Boy King)","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 5 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"3e35df4d-8878-56ee-b3f3-028fea9f7f01","kind":"Personagens","name":"Man O’ Metal","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 6 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"b7e6ead9-e266-5eea-83b7-4745ce8b5976","kind":"Personagens","name":"Golden Lad","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 6 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"f1dac164-c6ab-57b7-bf66-617b90493149","kind":"Personagens","name":"Rainbow Boy","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 6 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"0a527187-1431-5609-8413-87b6194c3bed","kind":"Personagens","name":"Airman","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 6 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"e6a558e4-0bba-5a4d-8f03-dd5b0b0ba047","kind":"Personagens","name":"Radior","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 6 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"7e9aa370-75fe-56ac-94c9-74e09dbe4342","kind":"Personagens","name":"Man of War","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 6 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"81e27be1-923e-5c96-946b-802278e0923a","kind":"Personagens","name":"Black Owl","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 6 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"67dc36a5-2786-5b73-bec5-aad3f49db4cf","kind":"Personagens","name":"Yank","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 6 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"e5694c41-558d-544a-bb8c-a01c3d12b92a","kind":"Personagens","name":"Doodle","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 6 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"9ecaa37c-03b0-5eb8-9212-2017dea3fd0c","kind":"Personagens","name":"Sparkman","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 6 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"991fe2d1-4a84-5905-ac9d-9534afbf560e","kind":"Personagens","name":"Doc (Doc Strange)","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 6 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"c0540a08-e66b-5206-8c60-c2201533baef","kind":"Personagens","name":"Dart","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 6 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"54ea4d5d-c4df-55d6-a1ac-510df6d307de","kind":"Personagens","name":"Ace","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • edição 6 • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"234a42a8-0d6d-5414-acf3-3499ce86b249","kind":"Personagens","name":"Masked Marvel","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • coletânea • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"9375a868-38ea-55ec-8252-67baa402eb09","kind":"Personagens","name":"Sky Wizard","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • coletânea • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"3bb61756-4f1c-52fa-9174-4c7d780e469f","kind":"Personagens","name":"Brad Spencer (Wonderman)","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • coletânea • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"7f0d3f32-ab4b-595c-bcee-54ba9908af6d","kind":"Personagens","name":"Martan the Marvel Man","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • coletânea • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"dcbd8deb-448a-5858-ba19-4d63f2f11b5d","kind":"Personagens","name":"Vana","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • coletânea • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"9432cac1-c3cd-5270-9997-fbf434508346","kind":"Personagens","name":"Professor Supermind","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • coletânea • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"f7c05f46-7ae4-56cd-8853-82faa58d9d96","kind":"Personagens","name":"Son (Professor Supermind)","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • coletânea • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"c2991a6d-c0f8-5eb3-bb29-5ca078f39d77","kind":"Personagens","name":"Power Nelson","state":"Proposta","rev":0,"data":{"Referências":"https://en.wikipedia.org/wiki/Project_Superpowers#Characters • Character sketches • coletânea • Versão Dynamite. Origem, direitos e estreia a verificar."}},{"id":"c59dd0a0-e993-5b5e-9761-63b6ed5b26e1","name":"Slam Bradley","kind":"Personagens","state":"Proposta","rev":0,"data":{"Identidade_civil":"Slam Bradley","Editora":"DC Comics","Criadores":"Malcolm Wheeler-Nicholson, Jerry Siegel e Joe Shuster","Publicação":"Detective Comics #1","Ano_editorial":"1937","Referências":"https://en.wikipedia.org/wiki/Slam_Bradley"}},{"id":"f9bf6950-ea17-5afb-99f1-72884d8d0ff7","name":"Slam Bradley · Detective Comics #1","kind":"Fontes","state":"Referência histórica","rev":0,"data":{"Participantes":"c59dd0a0-e993-5b5e-9761-63b6ed5b26e1","Ano_editorial":"1937","Editora":"DC Comics","Criadores":"Malcolm Wheeler-Nicholson, Jerry Siegel e Joe Shuster","Publicação":"Detective Comics #1","Referências":"https://en.wikipedia.org/wiki/Slam_Bradley"}},{"id":"cfab239a-5d18-5645-b819-0b6ee1e1d681","name":"Superman","kind":"Personagens","state":"Proposta","rev":0,"data":{"Identidade_civil":"Clark Kent","Editora":"DC Comics","Criadores":"Jerry Siegel e Joe Shuster","Publicação":"Action Comics #1","Ano_editorial":"1938","Referências":"https://en.wikipedia.org/wiki/Superman"}},{"id":"ae74d0f0-b567-5d3f-b678-ea6b547e21ca","name":"Superman · Action Comics #1","kind":"Fontes","state":"Referência histórica","rev":0,"data":{"Participantes":"cfab239a-5d18-5645-b819-0b6ee1e1d681","Ano_editorial":"1938","Editora":"DC Comics","Criadores":"Jerry Siegel e Joe Shuster","Publicação":"Action Comics #1","Referências":"https://en.wikipedia.org/wiki/Superman"}},{"id":"d54170d5-6a09-5939-a3dc-7d29b3ff9586","name":"Zatara","kind":"Personagens","state":"Proposta","rev":0,"data":{"Identidade_civil":"Giovanni Zatara","Editora":"DC Comics","Criadores":"Fred Guardineer","Publicação":"Action Comics #1","Ano_editorial":"1938","Referências":"https://en.wikipedia.org/wiki/Zatara"}},{"id":"2b885c65-322e-5d46-80c9-1dbdd4329c46","name":"Zatara · Action Comics #1","kind":"Fontes","state":"Referência histórica","rev":0,"data":{"Participantes":"d54170d5-6a09-5939-a3dc-7d29b3ff9586","Ano_editorial":"1938","Editora":"DC Comics","Criadores":"Fred Guardineer","Publicação":"Action Comics #1","Referências":"https://en.wikipedia.org/wiki/Zatara"}},{"id":"e8aa0b69-9b04-5767-a380-ea78ebb1bcdc","name":"Crimson Avenger","kind":"Personagens","state":"Proposta","rev":0,"data":{"Identidade_civil":"Lee Walter Travis","Editora":"DC Comics","Criadores":"Jim Chambers","Publicação":"Detective Comics #20","Ano_editorial":"1938","Referências":"https://en.wikipedia.org/wiki/Crimson_Avenger_(Lee_Travis)"}},{"id":"061a49ef-a109-532e-974b-2a5ce4e0e735","name":"Crimson Avenger · Detective Comics #20","kind":"Fontes","state":"Referência histórica","rev":0,"data":{"Participantes":"e8aa0b69-9b04-5767-a380-ea78ebb1bcdc","Ano_editorial":"1938","Editora":"DC Comics","Criadores":"Jim Chambers","Publicação":"Detective Comics #20","Referências":"https://en.wikipedia.org/wiki/Crimson_Avenger_(Lee_Travis)"}},{"id":"435b3b70-bfc2-5296-a53c-f661cc7c646a","name":"Batman","kind":"Personagens","state":"Proposta","rev":0,"data":{"Identidade_civil":"Bruce Wayne","Editora":"DC Comics","Criadores":"Bob Kane e Bill Finger","Publicação":"Detective Comics #27","Ano_editorial":"1939","Referências":"https://en.wikipedia.org/wiki/Batman"}},{"id":"39f9c1ad-027e-5ada-971a-f01ddf3e3b4f","name":"Batman · Detective Comics #27","kind":"Fontes","state":"Referência histórica","rev":0,"data":{"Participantes":"435b3b70-bfc2-5296-a53c-f661cc7c646a","Ano_editorial":"1939","Editora":"DC Comics","Criadores":"Bob Kane e Bill Finger","Publicação":"Detective Comics #27","Referências":"https://en.wikipedia.org/wiki/Batman"}},{"id":"2f40709b-284f-5dd2-bf96-ac7f2e2c71f1","name":"The Flame · Wonderworld Comics #3","kind":"Fontes","state":"Referência histórica","rev":0,"data":{"Participantes":"7092fc4c-bab0-5f4f-bd0d-bfc615c585c9","Ano_editorial":"1939","Editora":"Fox Feature Syndicate","Criadores":"Will Eisner e Lou Fine","Publicação":"Wonderworld Comics #3","Referências":"https://en.wikipedia.org/wiki/The_Flame_(comics)"}},{"id":"9475f15f-b62e-5908-b6ed-867a9d4ac323","name":"The Black Terror · Exciting Comics #9","kind":"Fontes","state":"Referência histórica","rev":0,"data":{"Participantes":"93b65917-8e99-5fee-bb45-56f6675aab07","Ano_editorial":"1941","Editora":"Nedor Comics","Criadores":"Richard E. Hughes e Don Gabrielson","Publicação":"Exciting Comics #9","Referências":"https://en.wikipedia.org/wiki/Black_Terror"}},{"id":"144aef31-0762-5064-b6d4-7827169d2243","name":"Fighting Yank · Startling Comics #10","kind":"Fontes","state":"Referência histórica","rev":0,"data":{"Participantes":"c8c07d2c-2fd5-511e-bf90-59f731183a5a","Ano_editorial":"1941","Editora":"Nedor Comics","Criadores":"Richard E. Hughes e Jon L. Blummer","Publicação":"Startling Comics #10","Referências":"https://en.wikipedia.org/wiki/Fighting_Yank"}},{"id":"fa888c9c-a687-5acb-9de5-4a8a2ef7d902","kind":"Personagens","name":"Flash (Jay Garrick)","state":"Proposta","data":{"Identidade_civil":"Jay Garrick","Ano_editorial":"1939","Publicação":"Flash Comics #1","Referências":"https://en.wikipedia.org/wiki/Jay_Garrick • Data de capa de janeiro de 1940. Publicação em novembro de 1939 conforme https://en.wikipedia.org/wiki/Jay_Garrick","Criadores":"Gardner Fox e Harry Lampert"},"rev":0},{"id":"c9e1ae22-7a4d-583a-9d7b-31234af49d14","kind":"Fontes","name":"Flash (Jay Garrick) · Flash Comics #1","state":"Referência histórica","data":{"Participantes":"fa888c9c-a687-5acb-9de5-4a8a2ef7d902","Ano_editorial":"1939","Publicação":"Flash Comics #1","Referências":"https://en.wikipedia.org/wiki/Jay_Garrick • Data de capa de janeiro de 1940. Publicação em novembro de 1939 conforme https://en.wikipedia.org/wiki/Jay_Garrick","Criadores":"Gardner Fox e Harry Lampert"},"rev":0},{"id":"c75af740-bfb8-54fc-aa69-3d47d7a324d3","kind":"Personagens","name":"Gavião Negro (Carter Hall)","state":"Proposta","data":{"Identidade_civil":"Carter Hall","Ano_editorial":"1939","Publicação":"Flash Comics #1","Referências":"https://en.wikipedia.org/wiki/Hawkman_(Carter_Hall) • Data de capa de janeiro de 1940. Publicação em novembro de 1939 conforme https://en.wikipedia.org/wiki/Jay_Garrick"},"rev":0},{"id":"2612ee76-9bde-5e91-b52e-c975a80dc3d2","kind":"Fontes","name":"Gavião Negro (Carter Hall) · Flash Comics #1","state":"Referência histórica","data":{"Participantes":"c75af740-bfb8-54fc-aa69-3d47d7a324d3","Ano_editorial":"1939","Publicação":"Flash Comics #1","Referências":"https://en.wikipedia.org/wiki/Hawkman_(Carter_Hall) • Data de capa de janeiro de 1940. Publicação em novembro de 1939 conforme https://en.wikipedia.org/wiki/Jay_Garrick"},"rev":0},{"id":"90633050-d2f3-5107-b5e1-7529ada4c114","kind":"Personagens","name":"Lanterna Verde (Alan Scott)","state":"Proposta","data":{"Identidade_civil":"Alan Scott","Ano_editorial":"1940","Publicação":"All-American Comics #16","Referências":"https://en.wikipedia.org/wiki/Alan_Scott","Criadores":"Martin Nodell e Bill Finger"},"rev":0},{"id":"01e403dd-69ab-50d9-826d-bd473cf447c4","kind":"Fontes","name":"Lanterna Verde (Alan Scott) · All-American Comics #16","state":"Referência histórica","data":{"Participantes":"90633050-d2f3-5107-b5e1-7529ada4c114","Ano_editorial":"1940","Publicação":"All-American Comics #16","Referências":"https://en.wikipedia.org/wiki/Alan_Scott","Criadores":"Martin Nodell e Bill Finger"},"rev":0},{"id":"c60d3042-c13d-5ad7-b4a0-70e6fd452e9c","kind":"Personagens","name":"Átomo (Al Pratt)","state":"Proposta","data":{"Identidade_civil":"Al Pratt","Ano_editorial":"1940","Publicação":"All-American Comics #19","Referências":"https://en.wikipedia.org/wiki/Atom_(Al_Pratt)"},"rev":0},{"id":"bdcd24dd-83fb-5087-902d-ac5f96e1fe61","kind":"Fontes","name":"Átomo (Al Pratt) · All-American Comics #19","state":"Referência histórica","data":{"Participantes":"c60d3042-c13d-5ad7-b4a0-70e6fd452e9c","Ano_editorial":"1940","Publicação":"All-American Comics #19","Referências":"https://en.wikipedia.org/wiki/Atom_(Al_Pratt)"},"rev":0},{"id":"cc25a72c-61ab-522c-9b15-f4508e233afa","kind":"Personagens","name":"Sandman (Wesley Dodds)","state":"Proposta","data":{"Identidade_civil":"Wesley Dodds","Ano_editorial":"1939","Publicação":"New York World's Fair Comics #1","Referências":"https://en.wikipedia.org/wiki/Sandman_(Wesley_Dodds)","Criadores":"Gardner Fox e Bert Christman"},"rev":0},{"id":"b5ca6d3a-c794-5aed-973b-a64b5ec2b922","kind":"Fontes","name":"Sandman (Wesley Dodds) · New York World's Fair Comics #1","state":"Referência histórica","data":{"Participantes":"cc25a72c-61ab-522c-9b15-f4508e233afa","Ano_editorial":"1939","Publicação":"New York World's Fair Comics #1","Referências":"https://en.wikipedia.org/wiki/Sandman_(Wesley_Dodds)","Criadores":"Gardner Fox e Bert Christman"},"rev":0},{"id":"0d2b6c05-9d2e-576d-b375-06eaecf65ec8","kind":"Personagens","name":"Senhor Destino (Kent Nelson)","state":"Proposta","data":{"Identidade_civil":"Kent Nelson","Ano_editorial":"1940","Publicação":"More Fun Comics #55","Referências":"https://en.wikipedia.org/wiki/Kent_Nelson","Criadores":"Gardner Fox e Howard Sherman"},"rev":0},{"id":"d1f78d84-cffa-58e7-b82a-0fbd5751e4e0","kind":"Fontes","name":"Senhor Destino (Kent Nelson) · More Fun Comics #55","state":"Referência histórica","data":{"Participantes":"0d2b6c05-9d2e-576d-b375-06eaecf65ec8","Ano_editorial":"1940","Publicação":"More Fun Comics #55","Referências":"https://en.wikipedia.org/wiki/Kent_Nelson","Criadores":"Gardner Fox e Howard Sherman"},"rev":0},{"id":"ca4a60a4-e284-51eb-97d0-b4e08413e7ad","kind":"Personagens","name":"Espectro (Jim Corrigan)","state":"Proposta","data":{"Identidade_civil":"Jim Corrigan","Ano_editorial":"1940","Publicação":"More Fun Comics #52","Referências":"https://en.wikipedia.org/wiki/Spectre_(DC_Comics_character)","Criadores":"Jerry Siegel e Bernard Baily"},"rev":0},{"id":"2d33b6a2-cba7-555e-94d9-3011c3f017e8","kind":"Fontes","name":"Espectro (Jim Corrigan) · More Fun Comics #52","state":"Referência histórica","data":{"Participantes":"ca4a60a4-e284-51eb-97d0-b4e08413e7ad","Ano_editorial":"1940","Publicação":"More Fun Comics #52","Referências":"https://en.wikipedia.org/wiki/Spectre_(DC_Comics_character)","Criadores":"Jerry Siegel e Bernard Baily"},"rev":0},{"id":"08a33c89-b585-5982-99e8-6a05151534b2","kind":"Personagens","name":"Homem-Hora (Rex Tyler)","state":"Proposta","data":{"Identidade_civil":"Rex Tyler","Ano_editorial":"1940","Publicação":"Adventure Comics #48","Referências":"https://en.wikipedia.org/wiki/Hourman","Criadores":"Ken Fitch e Bernard Baily"},"rev":0},{"id":"3402b52c-2387-5ff8-a710-065234b1514e","kind":"Fontes","name":"Homem-Hora (Rex Tyler) · Adventure Comics #48","state":"Referência histórica","data":{"Participantes":"08a33c89-b585-5982-99e8-6a05151534b2","Ano_editorial":"1940","Publicação":"Adventure Comics #48","Referências":"https://en.wikipedia.org/wiki/Hourman","Criadores":"Ken Fitch e Bernard Baily"},"rev":0},{"id":"ebe9bc83-5258-5061-ae75-e29cea2258d6","kind":"Fontes","name":"Sociedade da Justiça · Formação editorial original","state":"Referência histórica","data":{"Ano_editorial":"1940","Participantes":"fa888c9c-a687-5acb-9de5-4a8a2ef7d902,c75af740-bfb8-54fc-aa69-3d47d7a324d3,90633050-d2f3-5107-b5e1-7529ada4c114,c60d3042-c13d-5ad7-b4a0-70e6fd452e9c,cc25a72c-61ab-522c-9b15-f4508e233afa,0d2b6c05-9d2e-576d-b375-06eaecf65ec8,ca4a60a4-e284-51eb-97d0-b4e08413e7ad,08a33c89-b585-5982-99e8-6a05151534b2","Publicação":"All Star Comics #3 • inverno de 1940–1941","Criadores":"Gardner Fox e Sheldon Mayer","Referências":"https://en.wikipedia.org/wiki/Justice_Society_of_America • Formação da publicação original. A cronologia interna permanece em aberto."},"rev":0},{"id":"e3a1e80a-b65e-526d-9cbf-e39091befd2e","kind":"Fontes","name":"The Target · Niles Reed","state":"Referência histórica","data":{"Ano_editorial":"1940","Participantes":"4ae3a0ff-94ba-54b9-be06-6af0c55150d8","Publicação":"Target Comics #10","Editora":"Novelty Press","Criadores":"Dick Briefer (Dick Hamilton)","Referências":"https://en.wikipedia.org/wiki/Target_Comics • Niles Reed é o titular. Os dois parceiros aparecem a partir da edição seguinte."},"rev":0},{"id":"94ee6e04-8c7e-56ef-9960-2d2e6553d010","kind":"Fontes","name":"Targeteers · Divergência nos nomes civis","state":"Conflito","data":{"Participantes":"4ae3a0ff-94ba-54b9-be06-6af0c55150d8","Publicação":"Target Comics #11","Referências":"https://en.wikipedia.org/wiki/Target_Comics • Dave Foster e Tom Brown. A lista de https://en.wikipedia.org/wiki/Project_Superpowers#Characters registra Dave Brown e Tom Foster. Conferir ambas as edições originais antes de separar ou alterar as fichas."},"rev":0},{"id":"00000000-0000-4000-8000-000000000001","name":"Sociedade da Justiça","kind":"Equipes","state":"Pendente","rev":0,"data":{}},{"id":"00000000-0000-4000-8000-000000000002","name":"Companhia da Liberdade","kind":"Equipes","state":"Pendente","rev":0,"data":{}},{"id":"00000000-0000-4000-8000-000000000003","name":"Liga da Justiça","kind":"Equipes","state":"Pendente","rev":0,"data":{}},{"id":"00000000-0000-4000-8000-000000000004","name":"Corporação Infinito","kind":"Equipes","state":"Pendente","rev":0,"data":{}},{"id":"00000000-0000-4000-8000-000000000005","name":"Titãs","kind":"Equipes","state":"Pendente","rev":0,"data":{}},{"id":"00000000-0000-4000-8000-000000000006","name":"Justiça Jovem","kind":"Equipes","state":"Pendente","rev":0,"data":{}},{"id":"00000000-0000-4000-8000-000000000007","name":"Guardiões Globais","kind":"Equipes","state":"Pendente","rev":0,"data":{}},{"id":"00000000-0000-4000-8000-000000000008","name":"Renegados","kind":"Equipes","state":"Pendente","rev":0,"data":{}},{"id":"00000000-0000-4000-8000-000000000009","name":"Aves de Rapina","kind":"Equipes","state":"Pendente","rev":0,"data":{}},{"id":"00000000-0000-4000-8000-000000000010","name":"Esquadrão Suicida","kind":"Equipes","state":"Pendente","rev":0,"data":{}},{"id":"00000000-0000-4000-8000-000000000011","name":"Checkmate","kind":"Equipes","state":"Pendente","rev":0,"data":{}}];
function readPublic<T>(k:string,fallback:T):T {try{return JSON.parse(localStorage.getItem("dcr-pages-"+k)||"null") ?? fallback}catch{return fallback}}
async function publicApi(path:string,body:any){const catalog=readPublic("catalog",initialPublic);const history=readPublic<any[]>("history",[]);if(path==="catalog")return catalog;if(path==="history")return history.slice(0,100);if(path==="versions")return history.filter(h=>h.snapshot.id===body.id&&(!body.before||h.seq<body.before)).slice(0,25);if(path==="save"){for(const row of body){const e=parse(row);const i=catalog.findIndex(x=>x.id===e.id);if(i>=0){history.unshift({seq:Date.now()+history.length,at:new Date().toISOString(),snapshot:catalog[i]});catalog[i]={...e,rev:catalog[i].rev+1}}else catalog.push(e)}localStorage.setItem("dcr-pages-history",JSON.stringify(history));localStorage.setItem("dcr-pages-catalog",JSON.stringify(catalog));return true}return true;}
let token = "";
async function api(path: string, body: unknown = {}) {
  if (publicMode) return publicApi(path,body);
  const response = await fetch("/" + path, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    if (response.status === 403 && token) location.reload();
    throw Error(
      "Acesso negado ou registro inválido. Confira a senha e a versão dos dados.",
    );
  }
  return response.json();
}
const year = new Date().getFullYear();
function Brand() {
  return (
    <div className="flex items-center gap-3">
      <strong>DC</strong>
      <div className="font-bold tracking-widest">
        REIMAGINED<small className="block">THE DEFINITIVE CHRONICLES</small>
      </div>
    </div>
  );
}
function App() {
  const [ok, auth] = use(false),
    [msg, say] = use(""),
    [show, toggle] = use(false),
    [busy, wait] = use(false);
  useEffect(() => {
    const sub = db?.auth.onAuthStateChange((ev) => {
      if (ev === "SIGNED_OUT") auth(false);
    });
    return () => sub?.data.subscription.unsubscribe();
  }, []);
  if (publicMode) return <Bible />;
  if (ok)
    return (
      <Desk
        exit={() => {
          auth(false);
          if (local) {
            api("logout").catch(() => {});
            token = "";
          } else db?.auth.signOut();
        }}
      />
    );
  return (
    <main>
      <section className="cover">
        <Brand />
        <div className="legend">
          <small>VOLUME I　 /　 1937 — 2052</small>
          <h1>DC Reimagined</h1>
          <em>The Definitive Chronicles</em>
        </div>
      </section>
      <section className="gate">
        <form
          onSubmit={async (ev) => {
            ev.preventDefault();
            if (local) {
              try {
                token = await api("login", {
                  password: new FormData(ev.currentTarget).get("password"),
                });
                auth(true);
              } catch (err: any) {
                say(err.message);
              }
              return;
            }
            if (!db)
              return say(
                "Arquivo indisponível. Configuração do Supabase pendente.",
              );
            wait(true);
            say("");
            const f = new FormData(ev.currentTarget);
            try {
              const { error } = await db.auth.signInWithPassword({
                email: String(f.get("email")),
                password: String(f.get("password")),
              });
              if (!error && (await db.rpc("is_owner")).data === true)
                auth(true);
              else {
                await db.auth.signOut();
                say("Acesso negado. Confira suas credenciais.");
              }
            } catch {
              say("Conexão indisponível.");
            } finally {
              wait(false);
            }
          }}
        >
          <div className="flex items-center gap-3">
            <LockKeyhole size={17} />
            <small>ARQUIVO PRIVADO</small>
            <hr />
          </div>
          <h2>Entrar no acervo</h2>
          <p>Use suas credenciais de proprietário para acessar as crônicas.</p>
          {!local && (
            <label>
              E-mail
              <div>
                <Mail />
                <input
                  required
                  name="email"
                  type="email"
                  autoComplete="username"
                  placeholder="seu@email.com"
                />
              </div>
            </label>
          )}
          <label>
            Senha
            <div>
              <LockKeyhole />
              <input
                required
                name="password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
              />
              <button
                type="button"
                aria-label="Exibir senha"
                onClick={() => toggle(!show)}
              >
                {show ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </label>
          <button className="gold w-full mt-8" disabled={busy}>
            {busy ? "Verificando…" : "Acessar arquivo"}
            <ArrowRight size={19} />
          </button>
          <p role="alert">{msg}</p>
          <footer>
            <ShieldCheck size={16} /> Acesso exclusivo do proprietário
          </footer>
        </form>
      </section>
    </main>
  );
}
const pages = [
  "Painel",
  "Enciclopédia",
  "Cronologia",
  "Equipes",
  "Linhagens",
  "Batalhas e sagas",
  "Memorial",
  "Atlas",
  "Administração",
  "Fontes",
  "Comparador",
  "Revisão",
  "Galeria",
  "Organizações",
  "Sagas",
  "Planejamento",
];
const icons = [
  LayoutDashboard,
  Library,
  Clock,
  Users,
  Network,
  Swords,
  Landmark,
  MapIcon,
  Settings,
  BookOpen,
  GitCompare,
  ClipboardCheck,
  Images,
  Building2,
  ScrollText,
  Telescope,
];
const microImages: Record<string,string> = {"Superman":"https://jerome.galica.free.fr/dc%20comics/Superman/0Superman0.gif","Batman":"https://jerome.galica.free.fr/dc%20comics/Batman/Batman_TD.gif","Gavião Negro (Carter Hall)":"https://jerome.galica.free.fr/dc%20comics/Hawkman.gif","Sociedade da Justiça":"https://jerome.galica.free.fr/dc%20comics/Jsa/JSA_logo.gif","Corporação Infinito":"https://jerome.galica.free.fr/dc%20comics/Jsa/infinityinc/inflogo1.gif"};
const wikiTeams: Record<string,string> = {"Sociedade da Justiça":"Justice Society of America","Companhia da Liberdade":"Freedom Fighters (comics)","Liga da Justiça":"Justice League","Corporação Infinito":"Infinity, Inc.","Titãs":"Teen Titans","Justiça Jovem":"Young Justice","Guardiões Globais":"Global Guardians","Renegados":"Outsiders (comics)","Aves de Rapina":"Birds of Prey (team)","Esquadrão Suicida":"Suicide Squad","Checkmate":"Checkmate (comics)"};
const pic = (e: Entry) => e.data.Imagem || microImages[e.name] || (import.meta.env.BASE_URL + "night.svg");
const portraitCache = new Map<string,Promise<string>>();
function Portrait({entry,detail=false}:{entry:Entry;detail?:boolean}) {
 const [src,setSrc]=use(pic(entry)); const [credit,setCredit]=use("");
 useEffect(()=>{let alive=true;setSrc(pic(entry));setCredit("");if(entry.data.Imagem)return;const refs=entry.data.Referências||"";const match=String(refs).match(/https:\/\/en\.wikipedia\.org\/wiki\/([^\s#]+)/);const title=wikiTeams[entry.name]||(match&&!match[1].includes("Project_Superpowers")?decodeURIComponent(match[1]):entry.name+" (comics)");if(!portraitCache.has(title)){portraitCache.set(title,fetch("https://en.wikipedia.org/w/api.php?origin=*&action=query&format=json&redirects=1&prop=pageimages&pithumbsize=360&pilicense=free&titles="+encodeURIComponent(title)).then(r=>r.json()).then(j=>{const p:any=Object.values(j.query?.pages||{})[0];return p?.thumbnail?.source||""}).catch(()=>""))}portraitCache.get(title)?.then(url=>{if(alive&&url){setSrc(url);setCredit("Wikimedia · "+title)}});return()=>{alive=false}},[entry.id,entry.name,entry.data.Imagem]);
 return <div className="portrait-media"><img className={detail?"max-h-96":""} loading="lazy" alt={entry.name} src={src} onError={()=>setSrc(import.meta.env.BASE_URL+"night.svg")} style={{objectFit:"contain",width:"100%"}}/>{detail&&<small>{credit||(src===microImages[entry.name]?"Micro-heróis · Jérôme Galica":src.endsWith("night.svg")?"Imagem ainda não localizada":"Imagem de referência")}</small>}</div>;
}
type Version = { seq: number; at: string; snapshot: Entry };
function Versions({
  current,
  restore,
}: {
  current: Entry;
  restore: (e: Entry) => void;
}) {
  const [versions, show] = use<Version[]>([]),
    [err, message] = use(""),
    [busy, wait] = use(false),
    [more, setMore] = use(true);
  async function load() {
    wait(true);
    try {
      const before = versions.at(-1)?.seq;
      if (local) {
        const list = await api("versions", { id: current.id, before });
        setMore(list.length === 25);
        show([...versions, ...list]);
      } else {
        let request = db!
          .from("history")
          .select("*")
          .eq("snapshot->>id", current.id)
          .order("seq", { ascending: false })
          .limit(25);
        if (before) request = request.lt("seq", before);
        const { data, error } = await request;
        if (error) throw error;
        setMore(data.length === 25);
        show([...versions, ...data]);
      }
      message("");
    } catch (e: any) {
      message(e.message);
    } finally {
      wait(false);
    }
  }
  return (
    <details
      onToggle={(ev) => {
        if (ev.currentTarget.open && !versions.length) load();
      }}
    >
      <summary>Versões da ficha · revisão {current.rev}</summary>
      <p>
        Confira as diferenças com a revisão atual. A restauração só é gravada ao
        salvar a ficha.
      </p>
      {versions.map(({ snapshot: v, seq, at }) => {
        const data: Record<string, string> = {
            Nome: v.name,
            Revisão: v.state,
            ...v.data,
          },
          now: Record<string, string> = {
            Nome: current.name,
            Revisão: current.state,
            ...current.data,
          };
        const keys = [
          ...new Set([...Object.keys(data), ...Object.keys(now)]),
        ].filter((k) => data[k] !== now[k]);
        return (
          <section key={seq} className="version">
            <b>
              Versão {v.rev} · {new Date(at).toLocaleString("pt-BR")}
            </b>
            {keys.length ? (
              <>
                {keys.map((k) => (
                  <div key={k}>
                    <small>{k.replaceAll("_", " ")}</small>
                    <p>Antes — {data[k] || "Vazio"}</p>
                    <p>Hoje — {now[k] || "Vazio"}</p>
                  </div>
                ))}
                <button
                  className="link"
                  onClick={() => restore({ ...parse(v), rev: current.rev })}
                >
                  Revisar restauração da versão {v.rev}
                </button>
              </>
            ) : (
              <p>Conteúdo igual ao atual.</p>
            )}
          </section>
        );
      })}
      {err && <p role="alert">{err}</p>}
      {(err || (versions.length > 0 && more)) && (
        <button disabled={busy} onClick={load}>
          Consultar mais versões
        </button>
      )}
    </details>
  );
}
function Desk({ exit }: { exit: () => void }) {
  const [records, set] = use<Entry[]>([]),
    [page, go] = use(0),
    [y, time] = use(year),
    [q, search] = use(""),
    [filter, F] = use<Record<string, string>>({}),
    [kind, K] = use(kinds[0]),
    [edit, E] = use<Entry>(),
    [selected, S] = use<Entry>(),
    [msg, M] = use(""),
    [hist, H] = use<any[]>([]),
    [batch, B] = use<Entry[]>([]);
  const [past, mode] = use(false),
    [pair, compare] = use(["", ""]),
    [checked, check] = use<string[]>([]);
  const all = past ? historical(records, y) : records;
  const proposals = records.filter((a) => a.state === "Proposta");
  const picks = proposals.filter((a) => checked.includes(a.id));
  async function load() {
    if (local) {
      try {
        set(await api("catalog"));
        H(await api("history"));
      } catch (err: any) {
        M(err.message);
      }
      return;
    }
    const list: Entry[] = [];
    for (let i = 0; ; i += 500) {
      const { data, error } = await db!
        .from("catalog")
        .select("*")
        .order("id")
        .range(i, i + 499);
      if (error) return M(error.message);
      list.push(...data);
      if (data.length < 500) break;
    }
    set(list);
    const { data } = await db!
      .from("history")
      .select("*")
      .order("seq", { ascending: false })
      .limit(100);
    H(data || []);
  }
  useEffect(() => {
    load();
  }, []);
  function nav(i: number) {
    if ([8, 11].includes(i)) mode(false);
    go(i);
    S(undefined);
    search("");
    F({});
    M("");
  }
  async function save(rows: Entry[]) {
    try {
      rows.forEach(parse);
      const { error } = local
        ? { error: !(await api("save", rows)) }
        : await db!.rpc("save_batch", { batch: rows });
      if (error) throw error;
      E(undefined);
      S(undefined);
      B([]);
      check([]);
      await load();
      M("Registros salvos.");
    } catch (err: any) {
      M(err.message);
    }
  }
  const people = all.filter((e) => e.kind === kinds[0]),
    teams = all.filter((e) => e.kind === "Equipes");
  const find = (id: string) => all.find((a) => a.id === id);
  const active = (e: Entry) => status(e, y, all);
  const members = (e: Entry) =>
    all
      .filter(
        (a) =>
          ["Participações", "Formações"].includes(a.kind) &&
          a.data.Equipe === e.id &&
          inside(a, y),
      )
      .flatMap(ids);
  const vals = (e: Entry) =>
    [
      e.name,
      ...Object.values(e.data),
      ...ids(e).map((i) => find(i)?.name || ""),
    ].join(" ");
  const matches = (e: Entry) =>
    norm(vals(e)).includes(norm(q)) &&
    Object.entries(filter).every(
      ([k, v]) =>
        !v ||
        (k === "Equipe"
          ? members(find(v)!).includes(e.id)
          : k === "Status"
            ? active(e) === v
            : k === "Revisão"
              ? e.state === v
              : k === "Período"
                ? inside(e, y) || +e.data.Ano === y || active(e) === "Ativo"
                : norm(e.data[k] || "").includes(norm(v))),
    );
  function link(e?: Entry) {
    return (
      e && (
        <button
          key={e.id}
          className="link"
          onClick={() => {
            S(e);
            window.scrollTo(0, 0);
          }}
        >
          {e.name}
        </button>
      )
    );
  }
  function cards(list: Entry[]) {
    return !list.length ? (
      <div className="empty">
        Lacuna no acervo • nenhum registro encontrado.
      </div>
    ) : (
      <div className="cards">
        {list.map((e) => (
          <button className="card" key={e.id} onClick={() => S(e)}>
            {["Personagens","Equipes","Atlas","Imagens"].includes(e.kind) && <Portrait entry={e}/>}
            <small>
              {e.state} • {e.kind === "Personagens" ? active(e) : e.kind}
            </small>
            <h3>{e.name}</h3>
            {e.data.Ano_editorial && <p>Publicação • {e.data.Ano_editorial}</p>}
            {e.data.Ano && (
              <p>
                {e.data.Ano} · {e.data.Consequências}
              </p>
            )}
            {e.kind === "Personagens" && e.data.Identidade_civil && (
              <p>{e.data.Identidade_civil}</p>
            )}
            {e.kind === "Equipes" && (
              <p>
                {people
                  .filter((a) => members(e).includes(a.id))
                  .map((a) => a.name)
                  .join(", ") || "Formação desconhecida em " + y}
              </p>
            )}
            {e.data.Pessoa && (
              <p>
                {find(e.data.Pessoa)?.name} →{" "}
                {find(e.data.Destino || e.data.Equipe)?.name}
              </p>
            )}
          </button>
        ))}
      </div>
    );
  }
  const block = (title: string, list: Entry[]) => (
    <section key={title}>
      <h3>
        {title} · {list.length}
      </h3>
      {cards(list)}
    </section>
  );
  function download(csv: boolean) {
    const s = csv
      ? Papa.unparse(
          all.map((a) => ({ ...a, data: JSON.stringify(a.data) })),
          { escapeFormulae: true },
        )
      : JSON.stringify(all, null, 2);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([s]));
    a.download = "acervo-" + Date.now() + (csv ? ".csv" : ".json");
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  function control(k: string, e: Entry) {
    const d = e.data,
      v = d[k] || "",
      change = (x: string) => E({ ...e, data: { ...d, [k]: x } });
    const type = ["Pessoa", "Destino", "Participantes"].includes(k)
      ? "Personagens"
      : k === "Equipe"
        ? "Equipes"
        : k === "Local"
          ? "Atlas"
          : "";
    return (
      <label key={k}>
        {k.replace("_", " ")}
        {type ? (
          <select
            multiple={k === "Participantes"}
            value={k === "Participantes" ? v.split(",") : v}
            onChange={(ev) =>
              change(
                [...ev.target.selectedOptions].map((o) => o.value).join(","),
              )
            }
          >
            {k !== "Participantes" && <option value="">Selecionar</option>}
            {all
              .filter((a) => a.kind === type)
              .map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
          </select>
        ) : k === "Tipo" && e.kind === "Linhagens" ? (
          <select value={v} onChange={(ev) => change(ev.target.value)}>
            {["", "Descendência", "Adoção", "Mentoria", "Sucessão"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        ) : dates.includes(k) ? (
          <input
            type="number"
            min="1"
            max="9999"
            value={v}
            onChange={(ev) => change(ev.target.value)}
          />
        ) : k === "Imagem" ? (
          <>
            <input
              type="url"
              placeholder="https://endereço-da-imagem"
              value={v}
              onChange={(ev) => change(ev.target.value.trim())}
            />
            {v.startsWith("https://") && (
              <img key={v} src={v} alt="Prévia da imagem" className="max-h-48" />
            )}
          </>
        ) : (
          <textarea value={v} onChange={(ev) => change(ev.target.value)} />
        )}
      </label>
    );
  }
  const annual = (k: string) => people.filter((e) => +e.data[k] === y);
  const rel = selected ? all.filter((a) => ids(a).includes(selected.id)) : [];
  function tree(a: Entry, path: string[]): React.ReactNode {
    const branches = all.filter(
      (e) =>
        e.kind === "Linhagens" &&
        e.data.Pessoa === a.id &&
        (!e.data.Início || inside(e, y)),
    );
    return (
      <div className="branch" key={a.id}>
        {link(a)}
        {!path.includes(a.id) &&
          branches.map((e) => (
            <div key={e.id}>
              <small>
                {e.data.Tipo} • {e.state}
              </small>
              {find(e.data.Destino) &&
                tree(find(e.data.Destino)!, [...path, a.id])}
            </div>
          ))}
      </div>
    );
  }
  return (
    <div className="desk">
      <aside>
        <Brand />
        {pages.map((s, i) => {
          const Icon = icons[i];
          return (
            <button
              key={s}
              className={page === i ? "on" : ""}
              onClick={() => nav(i)}
            >
              <Icon />
              {s}
            </button>
          );
        })}
        <button onClick={exit}>
          <LogOut />
          Sair
        </button>
      </aside>
      <article>
        <header>
          <Search />
          <input
            placeholder="Buscar no acervo"
            value={q}
            onChange={(ev) => {
              S(undefined);
              search(ev.target.value);
            }}
          />
          <button
            aria-label="Ano anterior"
            onClick={() => {
              S(undefined);
              time(Math.max(1937, y - 1));
            }}
          >
            <ChevronLeft />
          </button>
          <select
            value={y}
            onChange={(ev) => {
              S(undefined);
              time(+ev.target.value);
            }}
          >
            {Array.from({ length: Math.max(2052, y) - 1936 }, (_, i) => (
              <option key={i}>{1937 + i}</option>
            ))}
          </select>
          <button
            aria-label="Próximo ano"
            onClick={() => {
              S(undefined);
              time(y + 1);
            }}
          >
            <ChevronRight />
          </button>
        </header>
        {![8, 11].includes(page) && (
          <div className="modes">
            <button
              aria-pressed={past}
              onClick={() => {
                mode(!past);
                S(undefined);
                F({});
                compare(["", ""]);
              }}
            >
              {past ? "Modo histórico • " + y : "Ver cânone até " + y}
            </button>
            <span>
              {past
                ? "Somente registros confirmados e datados"
                : "Todos os estados editoriais"}
            </span>
          </div>
        )}
        <p role="alert">{msg}</p>
        {selected ? (
          <>
            <button className="link" onClick={() => S(undefined)}>
              ← Voltar
            </button>
            <h2>{selected.name}</h2>
            <small>
              {selected.kind} • {selected.state}{" "}
              {selected.kind === "Personagens" && active(selected)}
            </small>
            {selected.kind === "Personagens" && (
              <p>
                Idade em {y} • {age(selected, y)}
              </p>
            )}
            {!past && (
              <button className="gold my-5" onClick={() => E(selected)}>
                Editar ficha
              </button>
            )}
            {!past && (
              <Versions
                key={selected.id}
                current={selected}
                restore={(e) => {
                  M("Restauração em revisão. Salvar criará uma nova versão.");
                  E(e);
                }}
              />
            )}
            {(["Personagens","Equipes","Imagens","Atlas"].includes(selected.kind)||selected.data.Imagem) && <Portrait entry={selected} detail/>}
            {Object.entries(selected.data).map(
              ([k, v]) =>
                v && (
                  <div className="row" key={k}>
                    <b>{k.replace("_", " ")}</b>{" "}
                    {[
                      "Pessoa",
                      "Destino",
                      "Participantes",
                      "Equipe",
                      "Local",
                    ].includes(k) ? (
                      v.split(",").map((i) => link(find(i)))
                    ) : k === "Referências" && v.startsWith("https://") ? (
                      <>
                        <a
                          href={v.split(" ")[0]}
                          rel="noreferrer"
                          target="_blank"
                        >
                          Consultar fonte ↗
                        </a>{" "}
                        {v.split(" ").slice(1).join(" ")}
                      </>
                    ) : (
                      v
                    )}
                  </div>
                ),
            )}
            {selected.kind === "Equipes" &&
              block(
                "Formação em " + y,
                people.filter((p) => members(selected).includes(p.id)),
              )}
            {selected.kind === "Personagens" &&
              block(
                "Equipes em " + y,
                teams.filter((t) => members(t).includes(selected.id)),
              )}
            {selected.kind === "Equipes" &&
              norm(selected.name) === "sociedade da justica" &&
              block(
                "Referências editoriais",
                all.filter(
                  (e) =>
                    e.kind === "Fontes" &&
                    e.name.startsWith("Sociedade da Justiça ·"),
                ),
              )}
            {block("Registros relacionados", rel)}
          </>
        ) : (
          <>
            <h2>{q ? "Pesquisa" : pages[page]}</h2>
            {(q || page === 1) && (
              <div className="grid sm:grid-cols-3 gap-3 mb-5">
                {[
                  "Poderes",
                  "Editora",
                  "Geração",
                  "Equipe",
                  "Status",
                  "Revisão",
                  "Período",
                ].map((k, i) => {
                  const props = {
                    value: filter[k] || "",
                    onChange: (ev: any) =>
                      F({ ...filter, [k]: ev.target.value }),
                  };
                  return i < 3 ? (
                    <input key={k} placeholder={k} {...props} />
                  ) : (
                    <select key={k} {...props}>
                      <option value="">{k}</option>
                      {i === 3
                        ? teams.map((a) => (
                            <option key={a.id} value={a.id}>
                              {a.name}
                            </option>
                          ))
                        : (i === 4
                            ? [...new Set(people.map(active))]
                            : i === 5
                              ? states
                              : ["Em " + y]
                          ).map((x) => <option key={x}>{x}</option>)}
                    </select>
                  );
                })}
              </div>
            )}
            {q ? (
              cards(all.filter(matches))
            ) : page === 0 ? (
              <>
                <div className="cards">
                  {[
                    people,
                    teams,
                    all.filter((a) => a.kind === "Acontecimentos"),
                  ].map((l, i) => (
                    <button
                      key={i}
                      className="card"
                      onClick={() => nav([1, 3, 2][i])}
                    >
                      <h2>{l.length}</h2>
                      {["Personagens", "Equipes", "Acontecimentos"][i]}
                    </button>
                  ))}
                </div>
                {block("Em destaque", people.slice(0, 4))}
                {block(
                  "Últimos acontecimentos",
                  all
                    .filter(
                      (a) => a.kind === "Acontecimentos" && +a.data.Ano <= y,
                    )
                    .sort((a, b) => +b.data.Ano - +a.data.Ano)
                    .slice(0, 5),
                )}
              </>
            ) : page === 1 ? (
              cards(people.filter(matches))
            ) : page === 2 ? (
              <div className="timeline">
                <input
                  type="range"
                  min={1937}
                  max={Math.max(y, 2052)}
                  value={y}
                  onChange={(e) => time(+e.target.value)}
                />
                <h2>{y}</h2>
                {block(
                  "Acontecimentos e consequências",
                  all.filter((e) => +e.data.Ano === y),
                )}
                {block("Nascimentos", annual("Nascimento"))}
                {block("Estreias", annual("Estreia"))}
                {!past &&
                  block(
                    "Publicações originais • fora do cânone",
                    all.filter(
                      (e) => e.kind === "Fontes" && +e.data.Ano_editorial === y,
                    ),
                  )}
                {block(
                  "Em atividade",
                  people.filter((e) => active(e) === "Ativo"),
                )}
                {block(
                  "Equipes",
                  teams.filter((t) => inside(t, y)),
                )}
                {block(
                  "Formações e identidades",
                  all.filter(
                    (a) =>
                      ["Formações", "Participações", "Identidades"].includes(
                        a.kind,
                      ) &&
                      (+a.data.Início === y || +a.data.Fim === y),
                  ),
                )}
                {block("Mortes", annual("Morte"))}
                {block("Aposentadorias", annual("Aposentadoria"))}
              </div>
            ) : page === 3 ? (
              cards([...teams, ...all.filter((e) => e.kind === "Organizações")])
            ) : page === 4 ? (
              <>
                {people
                  .filter(
                    (p) =>
                      all.some(
                        (e) => e.kind === "Linhagens" && e.data.Pessoa === p.id,
                      ) &&
                      !all.some(
                        (e) =>
                          e.kind === "Linhagens" && e.data.Destino === p.id,
                      ),
                  )
                  .map((a) => tree(a, []))}
                {cards(
                  all.filter((e) =>
                    ["Linhagens", "Relacionamentos"].includes(e.kind),
                  ),
                )}
              </>
            ) : page === 5 ? (
              cards(all.filter((e) => ["Batalhas", "Sagas"].includes(e.kind)))
            ) : page === 6 ? (
              cards(people.filter((e) => active(e) === "Falecido"))
            ) : page === 9 ? (
              <>
                <p>
                  Estreias editoriais documentadas. O ano de publicação não
                  define a estreia na cronologia.
                </p>
                {cards(
                  all
                    .filter((e) => e.kind === "Fontes")
                    .sort(
                      (a, b) => +a.data.Ano_editorial - +b.data.Ano_editorial,
                    ),
                )}
              </>
            ) : page === 10 ? (
              <>
                <div className="grid grid-cols-2 gap-3">
                  {pair.map((id, i) => (
                    <select
                      key={i}
                      aria-label={"Personagem " + (i + 1)}
                      value={id}
                      onChange={(ev) =>
                        compare(
                          pair.map((v, j) => (i === j ? ev.target.value : v)),
                        )
                      }
                    >
                      <option value="">Escolher personagem</option>
                      {people.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.name}
                        </option>
                      ))}
                    </select>
                  ))}
                </div>
                {pair.every((id) => find(id)) &&
                  [
                    "Idade",
                    "Status",
                    ...fields.Personagens.split(" ").filter(
                      (k) => k !== "Imagem",
                    ),
                  ].map((k) => {
                    const vs = pair.map((id) => {
                      const a = find(id)!;
                      return k === "Idade"
                        ? age(a, y)
                        : k === "Status"
                          ? active(a)
                          : a.data[k];
                    });
                    return (
                      vs.some(Boolean) && (
                        <div key={k} className="row">
                          <b>{k.replaceAll("_", " ")}</b>
                          <div className="grid grid-cols-2 gap-3">
                            {vs.map((v, i) => (
                              <div key={i}>{v || "Pendente"}</div>
                            ))}
                          </div>
                        </div>
                      )
                    );
                  })}
              </>
            ) : page === 11 ? (
              <>
                <h3>Alertas de continuidade</h3>
                {review(records).length ? (
                  review(records).map((s) => (
                    <div className="row" key={s}>
                      {s}
                    </div>
                  ))
                ) : (
                  <p>Nenhum alerta pelas regras atuais.</p>
                )}
                <h3>Propostas · {proposals.length}</h3>
                <div className="actions">
                  {["Confirmado", "Descartado", "Pendente"].map((state) => (
                    <button
                      key={state}
                      disabled={!picks.length}
                      onClick={() => {
                        if (
                          confirm(
                            "Alterar " +
                              picks.length +
                              " registros para " +
                              state +
                              "?",
                          )
                        )
                          save(picks.map((a) => ({ ...a, state })));
                      }}
                    >
                      {state} ({picks.length})
                    </button>
                  ))}
                </div>
                {proposals.map((a) => (
                  <div className="choice" key={a.id}>
                    <input
                      aria-label={"Selecionar " + a.name}
                      type="checkbox"
                      checked={checked.includes(a.id)}
                      onChange={(ev) =>
                        check(
                          ev.target.checked
                            ? [...checked, a.id]
                            : checked.filter((i) => i !== a.id),
                        )
                      }
                    />
                    {link(a)}
                    <p>{a.kind}</p>
                  </div>
                ))}
              </>
            ) : page === 12 ? (
              cards(all.filter((a) => !!a.data.Imagem || ["Personagens","Equipes"].includes(a.kind)))
            ) : page === 13 ? (
              cards(all.filter((a) => a.kind === "Organizações"))
            ) : page === 14 ? (
              cards(all.filter((a) => a.kind === "Sagas"))
            ) : page === 15 ? (
              cards(
                all
                  .filter(
                    (a) => +(a.data.Ano || a.data.Início || a.data.Estreia) > y,
                  )
                  .sort(
                    (a, b) =>
                      +(a.data.Ano || a.data.Início || a.data.Estreia) -
                      +(b.data.Ano || b.data.Início || b.data.Estreia),
                  ),
              )
            ) : page === 7 ? (
              cards(all.filter((e) => e.kind === "Atlas"))
            ) : (
              <>
                <div className="flex flex-wrap gap-3">
                  <select
                    className="max-w-52"
                    value={kind}
                    onChange={(ev) => K(ev.target.value)}
                  >
                    {kinds.map((k) => (
                      <option key={k}>{k}</option>
                    ))}
                  </select>
                  <button
                    className="gold"
                    onClick={() =>
                      E({
                        id: crypto.randomUUID(),
                        kind,
                        name: "",
                        rev: 0,
                        state: "Proposta",
                        data: {},
                      })
                    }
                  >
                    <Plus />
                    Novo registro
                  </button>
                </div>
                <details>
                  <summary>Backup e importação</summary>
                  <button className="link" onClick={() => download(false)}>
                    Exportar JSON
                  </button>
                  <button className="link" onClick={() => download(true)}>
                    Exportar CSV
                  </button>
                  <input
                    type="file"
                    accept=".csv,.json"
                    onChange={async (ev) => {
                      const file = ev.target.files?.[0];
                      B([]);
                      if (!file) return;
                      try {
                        const raw = await file.text();
                        const rows: Entry[] = file.name.endsWith(".csv")
                          ? Papa.parse<any>(raw, {
                              header: true,
                              skipEmptyLines: true,
                            }).data.map((a) => ({
                              ...a,
                              rev: +a.rev,
                              data: JSON.parse(a.data),
                            }))
                          : JSON.parse(raw);
                        const seen = new Set(all.map((a) => a.id));
                        const skipped = rows.filter((a) =>
                          seen.has(a.id),
                        ).length;
                        B(
                          rows
                            .filter((a) => !seen.has(a.id))
                            .map((a) => {
                              parse(a);
                              if (seen.has(a.id))
                                throw Error(
                                  "ID repetido. Importação cancelada.",
                                );
                              seen.add(a.id);
                              return { ...a, rev: 0 };
                            }),
                        );
                        M(
                          skipped
                            ? skipped + " IDs já existentes preservados."
                            : "",
                        );
                      } catch (err: any) {
                        M(err.message);
                      }
                    }}
                  />
                  {batch.length > 0 && (
                    <>
                      <p>{review([...all, ...batch]).join(" • ")}</p>
                      <button className="gold" onClick={() => save(batch)}>
                        Importar {batch.length} registros
                      </button>
                    </>
                  )}
                </details>
                <details>
                  <summary>Revisão de continuidade</summary>
                  {review(all).map((s) => (
                    <p key={s}>{s}</p>
                  ))}
                </details>
                <details>
                  <summary>Histórico • últimas 100 alterações</summary>
                  {hist.map((h) => (
                    <details key={h.seq}>
                      <summary>
                        {h.at} • {h.snapshot.name}
                      </summary>
                      <pre>{JSON.stringify(h.snapshot, null, 2)}</pre>
                    </details>
                  ))}
                </details>
                <details>
                  <summary>Propostas</summary>
                  {cards(all.filter((a) => a.state === "Proposta"))}
                </details>
                {cards(all.filter((e) => e.kind === kind))}
              </>
            )}
          </>
        )}
      </article>
      {edit && (
        <div className="overlay">
          <form
            onSubmit={(ev) => {
              ev.preventDefault();
              const prior = records.find((e) => e.id === edit.id);
              if (
                prior?.state === "Confirmado" &&
                !confirm("Gravar uma nova versão deste registro confirmado?")
              )
                return;
              save([edit]);
            }}
          >
            <h3>{edit.kind}</h3>
            <label>
              Nome
              <input
                required
                value={edit.name}
                onChange={(ev) => E({ ...edit, name: ev.target.value })}
              />
            </label>
            <label>
              Revisão
              <select
                value={edit.state}
                onChange={(ev) => E({ ...edit, state: ev.target.value })}
              >
                {states.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            {fields[edit.kind].split(" ").map((k) => control(k, edit))}
            <p>
              {review([...all.filter((a) => a.id !== edit.id), edit]).join(
                " • ",
              )}
            </p>
            <p>{msg}</p>
            <div className="flex gap-4">
              <button className="gold">Salvar</button>
              <button type="button" onClick={() => E(undefined)}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
if ("serviceWorker" in navigator) navigator.serviceWorker.register(import.meta.env.BASE_URL + "sw.js").catch(console.error);
