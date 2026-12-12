# Tripo 시험 모델 · 2026-12-12
- hanok-01.glb: 기와집 1채(text_to_model, PBR, 면 약 1만, 텍스처 2048 한 장, 3.4MB). 20크레딧.
- hanok-01-concept.jpg: Tripo가 먼저 그린 참고 그림. hanok-01-preview.png: three.js로 네 각도에서 찍은 실제 모델.
- 요청: {"type": "text_to_model", "prompt": "A single-story traditional Korean hanok house with a dark grey curved giwa tile roof, upturned eaves, red-brown wooden pillars, white plaster walls with lattice windows, raised stone foundation. Stylized game asset for an East Asian fantasy strategy game, clean shapes, isolated, no ground.", "negative_prompt": "people, text, ground plane, modern objects", "texture": true, "pbr": true, "face_limit": 10000}
- 게임에 넣을 때는 텍스처 1024로 줄이고 meshopt/Draco 압축(약 0.5MB 예상).
