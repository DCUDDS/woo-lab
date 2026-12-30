# Woo Lab 그림 생성 프롬프트 (ChatGPT 이미지 생성용)

사용법
1. ChatGPT에서 아래 프롬프트를 하나씩 붙여 넣는다.
2. 스타일을 맞추려면 지금 홈페이지에 들어 있는 임시 그림(예: images/research-oral.jpg)을 함께 첨부하고
   "첨부한 그림은 스타일 참고용이야. 내용은 아래대로 새로 그려줘."라고 덧붙인다.
3. 마음에 드는 그림을 내려받아 Claude에게 첨부하고 "이 그림으로 research-oral 바꿔줘"처럼 말한다.
   파일 크기 조정·이름 변경·교체는 Claude가 한다.

공통 스타일 문장 (각 프롬프트 앞에 이미 포함되어 있음)
> Cute 3D clay miniature illustration, soft matte clay material, 3/4 isometric view, bright off-white background with soft shadows. Colour palette: deep teal #174A45, mid teal #5E938B, pale teal #DCEAE7, warm bronze #B5844A, sand #F3E7D6, cream white. No brand names, no logos, no watermark, no text.

---

## 1. research-oral.jpg — 01 Oral Bioavailability Enhancement (가로 3:2, 1200×800)
Cute 3D clay miniature illustration, soft matte clay material, 3/4 isometric view, bright off-white background with soft shadows. Colour palette: deep teal #174A45, mid teal #5E938B, pale teal #DCEAE7, warm bronze #B5844A, sand #F3E7D6, cream white. No brand names, no logos, no watermark, no text.
Theme: improving the oral bioavailability of poorly water-soluble drugs. Centre: an open laptop whose screen shows two plasma concentration–time curves — a tall teal curve (new formulation) clearly above a low bronze curve (raw drug powder). Left: two glass beakers side by side — one with undissolved drug crystals sitting at the bottom, one where tiny particles disperse into a clear solution — plus a small vial of white powder and a spatula. Right: capsules, a tablet blister pack and a pill bottle. A small upward arrow and a check-mark badge. Landscape 3:2.

## 2. research-lai.jpg — 02 Long-acting Injectables (가로 3:2)
(공통 스타일 문장)
Theme: long-acting injectable drug delivery. Centre: a laptop screen showing a smooth sustained drug-release curve that stays flat inside a shaded therapeutic window across many days, next to a small desk calendar showing several weeks. Left: a syringe and a glass vial filled with tiny round polymer microspheres, with a magnifying circle showing porous spheres. Right: a vial whose contents turn from liquid to gel (thermoreversible hydrogel) and a small clock. Landscape 3:2.

## 3. research-nano.jpg — 03 Nanoparticle & Micelle Carriers (가로 3:2)
(공통 스타일 문장)
Theme: nanoparticle and polymeric micelle drug carriers. Left: a large cut-away clay model of a spherical micelle — teal outer shell and bronze drug core — with several smaller nanoparticles floating around it. Centre: a laptop screen showing a narrow bell-shaped particle size distribution. Right: a stylised cross-section of the intestinal wall with villi absorbing tiny particles, plus capsules and a pill bottle. Landscape 3:2.

## 4. research-topical.jpg — 04 Topical & Transdermal Delivery (가로 3:2)
(공통 스타일 문장)
Theme: topical and transdermal drug delivery. Left: a large rectangular cross-section block of skin layers (epidermis, dermis) with a microneedle patch pressing into the surface and tiny dots diffusing downward. Centre: a laptop screen showing a cumulative skin-permeation curve rising over time. Right: a cream tube, a small round transdermal patch, a dropper bottle and a hair follicle model. Landscape 3:2.

## 5. research-ai.jpg — 05 AI-driven Formulation Design (가로 3:2)
(공통 스타일 문장)
Theme: machine learning for pharmaceutical formulation design. Centre: a laptop screen showing a predicted-versus-observed scatter plot with points along a diagonal line and a small horizontal bar chart of feature importance. Left: a friendly small clay robot holding an Erlenmeyer flask, beside a simple neural-network node diagram. Right: formulation ingredients — powder jars, a beaker of polymer solution, a dish of microspheres and capsules. Landscape 3:2.

## 6. research-framework.jpg — 연구 모식도 (아주 가로로 긴 그림, 약 2.25:1)
글자가 들어가는 그림이다. 철자가 틀리면 "철자를 정확히 다시"라고 요청해 고친다.

Wide infographic, cute 3D clay miniature style, bright off-white background, palette deep teal #174A45, mid teal #5E938B, pale teal #DCEAE7, warm bronze #B5844A, sand #F3E7D6. Clean sans-serif text, spelled exactly as given.
Three columns from left to right, each with a dark-teal rounded header pill:
- Column 1 header "Drug candidates": four stacked isometric clay tiles, each with a small icon and label — "Poorly soluble drugs", "Peptides & biologics", "Repurposed drugs", "Anticancer agents".
- Curved teal arrows lead to Column 2 header "Formulation design": a 2×2 grid of cream cards numbered 01–04 — "Oral bioavailability" (beaker and capsule), "Long-acting injectables" (syringe with microspheres), "Nano & micelle carriers" (micelle sphere), "Topical & transdermal" (skin block with microneedle patch). Below the grid, a dark-teal bar with a small network icon and laptop: "05  AI-driven formulation design".
- An arrow leads to Column 3 header "Patient benefit": a clay patient happily taking a capsule, with three small cards "Better absorption", "Fewer doses", "Safer therapy".
Aspect ratio about 2.25:1 (for example 1880×830).

## 7. home-hero.jpg — 홈 상단 사진 (아주 가로로 긴 사진, 약 2.5:1)
이 그림만 사진풍이다. 왼쪽은 글자 아래 흐리게 깔리므로 중요한 내용은 오른쪽 절반에 둔다.

Photorealistic wide photograph of a modern pharmaceutics formulation laboratory in soft natural daylight, teal and warm wood tones. Left third (calm, slightly out of focus): a researcher in a white lab coat seen from the torso down, face out of frame, holding a tablet; a stack of textbooks whose spines read "Pharmaceutics", "Drug Delivery", "Biopharmaceutics". Right two-thirds (sharp, detailed): a monitor showing dissolution profiles and a particle size distribution chart; a bench with a dissolution tester, an analytical balance, glass beakers, vials of white powder, a small spray dryer, capsules and a tablet blister. No logos, no brand names, no watermark. Aspect ratio about 2.5:1 (for example 1980×790).

## 8. (선택) lab-logo.png — 로고
Minimal flat vector logo for a university pharmaceutics laboratory named "Woo Lab". Left: a simple circular emblem combining a capsule and small spheres (microspheres) in deep teal #174A45 and mid teal #5E938B with a bronze #B5844A accent. Right: the text "Woo Lab" in a clean sans-serif, deep teal, with a thin line and the subtitle "Pharmaceutics & Drug Delivery Systems" below. Horizontal layout about 3.4:1, transparent background, no gradients.
(연구실 이름을 바꿨다면 글자 부분을 새 이름으로 바꿔서 요청한다.)
