# 60초 3D 뉴스 릴스

진행자 캐릭터 없이 3D 소품으로 소식 3가지를 전하는 세로 영상(1080x1920, 60초, 여성 내레이션).

1. `bash news/engine/setup.sh <작업 폴더>` 후 작업 폴더로 이동 (예시 대본과 장면이 함께 복사됨)
2. `story.json`(대사)과 `scenes.js`(3D 장면)를 그날 뉴스에 맞게 새로 쓴다
3. `v/bin/python3 audio.py`: gap이 0.15~0.6이면 OK. ADJUST가 나오면 대사 양을 조절한다
4. `node render.js` (확인용 t00.png…) → `node render.js 결과.mp4` (완성본)

## story.json
`{"scenes":[{"lines":["문장", ["자막", "읽는 말"]]}]}`. 숫자나 영어처럼 잘못 읽기 쉬운 말은 [자막, 읽는 말]로 나눠 쓴다. 장면 수는 scenes.js와 같아야 한다.

## scenes.js
`scenes.push({bg, pod, accent, title:[..], small:1, x, s, build(g){ 물체를 만들어 g.add; return (u,L,d,t)=>{ 물체 움직임 } }})`
- u: 장면 시작 후 초, L: 각 문장의 시작 시각 배열, d: 장면 길이, t: 전체 시각. small:1이면 title 첫 줄이 작은 글씨가 된다.
- 화면 범위: x -2.3~2.3, y 0.3~3.9. 소품이 주인공이므로 가운데(x 0)에 크게 놓는다. x와 s는 소품 전체를 옮기거나 키울 때 쓴다.
- 냥대리를 비롯한 고양이나 진행자 캐릭터는 넣지 않는다(소품 속 그림 포함). 냥대리는 숏드라마 전용이다.
- 도우미는 engine.js 위쪽 참고: box, ball, cyl, cap, tor, ext, star, check, grp, pic, word, sign, phone, back, out, io, mix, cl.
- 크기를 0으로 만들 때는 Math.max(.001, 값)을 쓴다. 물체 위치는 매번 u와 t로 계산하고 누적하지 않는다(4개로 나눠 렌더링함).
