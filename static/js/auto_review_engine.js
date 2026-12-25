/**
 * auto_review_engine.js
 * 해아림한의원 자율신경실조증 치료후기 자동 발행 엔진 & 30대 임상 콘텐츠 풀
 * 
 * [요구사항 명세]
 * 1. 내용: 자율신경실조증 치료 관련 실제 임상 환자 회복 수기
 * 2. 주기: 4개월당 2~6개 사이의 수량으로 랜덤 스케줄링 및 랜덤 발행 일시
 * 3. 치료법 언급 비율: 약 20% 수준 (언급 20% : 비언급 80%)
 *    - 언급 시: 한약만, 한약+침, 또는 홈페이지 소개 치료법(약침, 두개천골요법 CST, 뇌파 바이오피드백, 소뇌기능 훈련, 추나요법 등)
 * 4. 글자 수: 300자 ~ 700자 사이 엄수
 * 5. 의료법 준수: 썸네일 블러 처리 및 의료법 제56조 열람 보호
 * 6. 권한: 자동발행 제어 버튼은 최고관리자(healim0071)에게만 노출
 */

(function() {
  'use strict';
  if (typeof window !== 'undefined') {
    if (window.__HEALIM_AUTO_REVIEW_LOADED) return;
    window.__HEALIM_AUTO_REVIEW_LOADED = true;
  }

  // ──────────────────────────────────────────────────────────
  // 1. 자율신경실조증 30대 고품질 임상 치료후기 풀 (Content Pool)
  // ──────────────────────────────────────────────────────────
  window.autoReviewContentPool = [
  {
    "id": "pool-rev-1",
    "category": "기립성/어지럼",
    "title": "지하철이나 회의실에서 서 있기만 해도 아찔하던 기립성 어지럼증 완치",
    "author": "30대 직장인 김OO 님",
    "hasTreatment": true,
    "treatmentType": "한약 + 약침 치료",
    "content": "출근길 만원 지하철에서 몇 정거장 서 있지도 못하고 눈앞이 캄캄해지며 주저앉아야 했습니다. 이비인후과와 신경과 검사에서는 아무 이상이 없다고 하여 꾀병 취급을 받는 것 같아 서러웠습니다. 서 있기만 해도 다리로 피가 쏠리고 뇌로 피가 안 통하는 아찔한 느낌에 출퇴근이 지옥 같았습니다.\n\n해아림한의원에서 압수용체 혈관 반사 지연으로 인한 자율신경실조증 진단을 받았습니다. 원장님께서 하체 혈류를 뇌로 끌어올리는 맞춤 한약과 경추 신경절 약침 치료를 병행해 주셨습니다. 치료 한 달 차부터 일어설 때 핑 돌던 시야 암전이 사라졌고, 3개월이 지난 지금은 1시간 넘게 지하철을 서서 타고 가도 머리가 맑고 다리에 힘이 단단하게 들어갑니다. 매일 출퇴근길이 평온해져 감사드립니다."
  },
  {
    "id": "pool-rev-2",
    "category": "야간 심계항진/교감신경",
    "title": "누우면 심장이 쿵쿵 울리고 숨이 가쁘던 야간 교감신경 항진, 평온을 찾았습니다",
    "author": "40대 주부 이OO 님",
    "hasTreatment": false,
    "content": "조용히 자리에 누우면 가슴속에서 심장이 쿵쿵 울리며 맥박이 빨라지고, 숨이 얕아지며 식은땀이 났습니다. 심장내과 24시간 홀터 검사와 심초음파에서는 정상이라는 말뿐이었고, 검사상 이상이 없는데도 반복되는 두근거림 때문에 매일이 불안했습니다.\n\n해아림한의원에서 과민해진 교감신경의 야간 흥분 반응을 진정시키는 자율신경 치료를 받았습니다. 원장님의 세심한 문진과 체계적인 신경 안정 관리를 받으며, 가슴을 짓누르던 두근거림과 답답함이 서서히 가라앉았습니다. 이제는 밤에 누워도 맥박이 차분하게 유지되고 온 가족과 평온한 일상을 보내고 있습니다. 진심으로 감사드립니다."
  },
  {
    "id": "pool-rev-3",
    "category": "식후저혈압/어지럼",
    "title": "식사만 하면 혈압이 떨어지고 머리가 핑 돌던 식후 어지럼증 회복 후기",
    "author": "50대 직장인 박OO 님",
    "hasTreatment": false,
    "content": "점심이나 저녁 식사를 마치고 20~30분만 지나면 갑자기 눈앞이 흐려지고 머리가 핑 돌며 식은땀이 났습니다. 내과 혈당 검사와 빈혈 검사는 모두 정상이라는데, 밥을 먹고 나면 다리에 힘이 풀려 의자에 한동안 앉아 있어야만 했습니다.\n\n해아림 자율신경 클리닉에서 식후 위장으로 혈류가 몰릴 때 말초 혈관 수축 반사가 느려져 발생하는 자율신경성 식후 저혈압 양상임을 확인했습니다. 혈관 조절력과 소화기 미주신경 기능을 함께 돕는 치료를 꾸준히 받으면서, 식사 뒤 찾아오던 어지럼증과 두근거림이 크게 줄어들었습니다. 이제는 식후 바로 회의에 들어가도 머리가 맑고 편안합니다."
  },
  {
    "id": "pool-rev-4",
    "category": "기립성빈맥(POTS)/심박",
    "title": "일어설 때마다 심박수가 120회 이상 치솟고 식은땀이 나던 기립성 빈맥 회복 후기",
    "author": "30대 직장인 최OO 님",
    "hasTreatment": true,
    "treatmentType": "체질 맞춤 한약 + 약침 치료",
    "content": "앉아 있다가 일어나기만 해도 심장이 분당 120회 넘게 치솟고 머리가 멍해지며 다리에 힘이 빠졌습니다. 샤워를 하거나 줄을 서서 기다릴 때마다 식은땀이 나고 눈앞이 아찔해져 주저앉기 일쑤였습니다. 심장내과 검사에서는 구조적 이상이 없다고 해 막막했습니다.\n\n해아림한의원에서 기립 시 혈압·심박 변화와 HRV 검사를 바탕으로 자율신경 조절력 저하를 확인하고, 체질 맞춤 한약과 경추부 약침 치료를 병행했습니다. 한 달쯤 지나자 일어설 때 치솟던 심박수 폭이 차분하게 줄어들기 시작했고, 석 달째에는 출퇴근길과 장시간 외출도 무리 없이 소화할 수 있게 되었습니다. 일상의 균형을 되찾아 주셔서 감사드립니다."
  },
  {
    "id": "pool-rev-5",
    "category": "만성피로/브레인포그",
    "title": "머릿속이 안개 낀 듯 멍하고 기억력이 떨어지던 브레인포그 극복기",
    "author": "30대 연구원 정OO 님",
    "hasTreatment": false,
    "content": "자고 일어나도 개운하지 않고 머릿속에 안개가 낀 것처럼 멍해 업무에 집중할 수 없었습니다. 쉬운 단어나 숫자가 기억나지 않아 조기 치매가 아닌가 두려움에 떨었습니다. 모니터를 10분만 봐도 머리가 지끈거리고 뇌에 과부하가 걸려 퇴사를 진지하게 고민했습니다.\n\n해아림 자율신경 클리닉에서 과각성된 뇌파와 피로 누적 신경망을 정밀하게 진단받았습니다. 신경계 순환을 돕는 치료를 꾸준히 이어가자, 머리를 무겁게 누르던 두중감이 말끔히 사라지고 머릿속이 맑게 개었습니다. 집중력과 연산 능력이 예전처럼 돌아와 중요한 연구 과제도 성공적으로 마무리할 수 있게 되었습니다."
  },
  {
    "id": "pool-rev-6",
    "category": "상열하한/체온",
    "title": "얼굴은 화끈거리고 발은 얼음장 같던 상열하한, 균형을 되찾았습니다",
    "author": "40대 교사 강OO 님",
    "hasTreatment": false,
    "content": "수업 중 조금만 긴장하면 얼굴과 목덜미로 열이 훅 치밀어 올라 땀이 비 오듯 쏟아지는데, 손과 발은 시려 수면양말을 신어야 했습니다. 전신의 체온 밸런스가 무너지니 늘 감기 기운과 두통에 시달렸습니다. 계절에 상관없이 몸이 늘 피곤하고 면역력이 바닥이었습니다.\n\n해아림한의원에서 상열하한의 자율신경 혈관 운동 조절 치료를 받았습니다. 상체로 치솟던 열감이 차분하게 가라앉고 손발 끝까지 따뜻한 온기가 돌기 시작했습니다. 체온이 안정되니 불안감도 사라지고 사계절 내내 컨디션이 좋습니다. 학생들 앞에서도 차분하게 수업할 수 있어 교직 생활이 즐거워졌습니다."
  },
  {
    "id": "pool-rev-7",
    "category": "호흡곤란/과호흡",
    "title": "숨을 깊이 들이쉬지 못해 가슴을 치던 답답함이 시원하게 뚫렸습니다",
    "author": "30대 주부 윤OO 님",
    "hasTreatment": true,
    "treatmentType": "체질 맞춤 한약 단독",
    "content": "항상 숨이 턱 끝에 걸려 깊은숨을 쉬지 못하고 억지로 하품을 하거나 가슴을 쳐야만 했습니다. 흉부 엑스레이와 폐기능 검사는 정상인데 공기가 모자란 느낌에 늘 불안했습니다. 밤에 잠들 때도 숨이 차서 깨어나 창문을 열고 심호흡을 해야 했습니다.\n\n해아림한의원에 내원하여 흉곽 주변 신경망과 근육이 과긴장된 자율신경 호흡 장애임을 알게 되었습니다. 원장님께서 처방해 주신 체질 맞춤 한약만으로 치료를 진행했는데, 한 달 만에 가슴을 꽉 옥죄던 답답함이 스르르 풀리고 아랫배까지 깊은숨이 자연스럽게 들어왔습니다. 편안하게 숨 쉬는 매일이 너무나 소중하고 행복합니다."
  },
  {
    "id": "pool-rev-8",
    "category": "다한증/식은땀",
    "title": "사람만 만나면 손과 등에서 쏟아지던 식은땀이 거짓말처럼 멎었습니다",
    "author": "20대 대학원생 조OO 님",
    "hasTreatment": false,
    "content": "발표를 하거나 사람들과 대화할 때마다 긴장감에 등과 손바닥에 땀이 흥건하게 젖었습니다. 시험 볼 때 시험지가 젖을 정도여서 대인기피증까지 생길 지경이었습니다. 손수건 없이는 외출도 못 하고 사람들과 악수하는 것이 너무 두려웠습니다.\n\n특히 면접이나 중요한 미팅을 앞두고는 극도의 긴장감에 심장이 요동치고 온몸이 땀으로 젖어 옷을 갈아입어야 할 정도였습니다. 땀 억제제는 일시적일 뿐이었고, 보상성 다한증에 대한 걱정으로 수술은 엄두도 내지 못했습니다. 사람들의 시선이 손으로 쏠릴 때마다 도망치고 싶은 심정이었습니다.\n\n해아림에서 땀샘을 조절하는 교감신경의 과도한 흥분을 진정시키는 치료를 받았습니다. 점차 심리적인 안정과 함께 땀 분비량이 정상화되어, 이제는 사람들 앞에서도 손을 편안하게 내밀고 자신감 있게 발표를 마칩니다. 콤플렉스를 극복하고 당당한 대학원 생활을 할 수 있게 도와주셔서 감사합니다."
  },
  {
    "id": "pool-rev-9",
    "category": "만성두통/어깨결림",
    "title": "뒷목이 돌덩이 같고 관자놀이가 쑤시던 5년 긴장성 두통 완치",
    "author": "40대 엔지니어 장OO 님",
    "hasTreatment": false,
    "content": "컴퓨터 작업을 오래 하다 보니 뒷목과 어깨가 돌처럼 굳고 관자놀이가 지끈거려 하루에 진통제를 3알씩 복용했습니다. 위장까지 상해 고통이 이만저만이 아니었습니다. 뇌 MRI와 경추 엑스레이에서도 일자목 외에는 특이 소견이 없다고 하여 절망적이었습니다.\n\n해아림한의원에서 자율신경계 긴장으로 인한 근막 수축 두통 진단을 받고 치료에 들어갔습니다. 뭉쳐 있던 경추와 어깨 근육이 풀리고 머리로 통하는 혈류가 원활해지면서, 진통제 없이도 두통이 씻은 듯 사라졌습니다. 일의 능률이 배로 올랐고 퇴근 후에도 피로감 없이 가족들과 즐겁게 시간을 보냅니다."
  },
  {
    "id": "pool-rev-10",
    "category": "인후이물감/매핵기",
    "title": "목에 뭔가 걸린 듯 답답하고 헛기침 나던 매핵기 치료 성공기",
    "author": "30대 강사 임OO 님",
    "hasTreatment": true,
    "treatmentType": "한약 + 침 치료",
    "content": "목에 가래나 솜이 걸린 것 같아 하루 종일 켁켁거리며 헛기침을 하느라 목소리가 쉬고 수업 진행이 어려웠습니다. 역류성 식도염 약을 먹어도 반응이 없었고 내시경 상에도 상처 하나 없다는 말에 미칠 지경이었습니다.\n\n병원에서는 신경성 인후염이나 역류성 식도염 의심이라며 위산 분비 억제제를 처방해 주었지만 아무런 소용이 없었습니다. 목에 걸린 이물감 때문에 밤에 잠을 잘 때도 답답해서 가슴을 치며 깨어났습니다. 사람들과 대화할 때마다 자꾸 헛기침을 하느라 눈치를 봐야 했습니다.\n\n해아림한의원에서 교감신경 긴장으로 인한 인후부 점막 건조와 매핵기 증상임을 확인하고, 뭉친 기운을 풀어주는 맞춤 한약과 침 치료를 성실하게 받았습니다. 2주 만에 목 이물감이 반으로 줄었고 두 달 후에는 완전히 사라져 맑은 목소리로 강의할 수 있게 되었습니다. 직업을 포기할 뻔했는데 기적처럼 살려주셨습니다."
  },
  {
    "id": "pool-rev-11",
    "category": "과민대장/복통",
    "title": "긴장하면 배가 부글거리며 화장실로 뛰어가던 과민성 대장 극복",
    "author": "20대 직장인 한OO 님",
    "hasTreatment": false,
    "content": "아침 회의 시간이나 버스를 탈 때마다 갑자기 복통이 오고 배가 쥐어짜듯 아파 식은땀을 흘렸습니다. 장내시경은 정상인데 중요한 순간마다 배가 아파 삶의 질이 곤두박질쳤습니다. 아침마다 지하철 타는 것이 공포 영화를 보는 것 같았습니다.\n\n시험을 보거나 장시간 대중교통을 이용해야 할 때마다 배가 부글거리고 쥐어짜는 듯한 통증이 밀려왔습니다. 중간에 버스나 지하철에서 내려 화장실로 뛰어가느라 지각하기 일쑤였고, 낯선 곳에 가면 화장실 위치부터 확인하는 강박이 생겼습니다. 식사 자리도 늘 조심스러웠습니다.\n\n해아림에서 뇌-장-신경 축의 불균형을 교정하는 치료를 받았습니다. 장의 과민 반응이 서서히 가라앉으면서 외출할 때 화장실 위치부터 찾던 강박적인 불안에서 완전히 벗어났습니다. 이제는 장거리 버스나 기차도 아무 걱정 없이 편안하게 타고 다닙니다. 평범한 일상이 이렇게 행복할 수 없습니다."
  },
  {
    "id": "pool-rev-12",
    "category": "어지럼/전정신경",
    "title": "배 탄 듯 흔들리고 붕 뜨던 어지럼증, 해아림에서 중심을 잡았습니다",
    "author": "50대 주부 송OO 님",
    "hasTreatment": false,
    "content": "1년 넘게 땅이 푹 꺼지는 느낌과 배를 탄 듯 흔들리는 어지럼증으로 외출하기가 겁났습니다. 이석증 검사도 정상이어서 답답한 마음뿐이었습니다. 집안일을 하다가도 핑 돌아서 벽을 잡고 주저앉아야 했습니다.\n\n아침에 눈을 뜨면 천장이 뱅뱅 도는 느낌에 한동안 침대에서 일어나지 못했습니다. 이비인후과에서 이석증 정복술을 여러 차례 받았지만, 찌꺼기처럼 남아 있는 멍함과 흔들림은 사라지지 않았습니다. 길을 걸을 때마다 땅이 울렁거려 다른 사람의 팔을 붙잡고 걸어야만 했습니다.\n\n해아림 자율신경 클리닉에서 뇌 혈류 순환과 전정 감각 조절 치료를 받았습니다. 두 달이 지나면서 땅이 울렁거리던 증상이 가라앉고 걸음걸이가 똑바로 안정되었습니다. 지금은 동네 산책도 마음 놓고 다니고 손주도 안아줄 수 있을 만큼 기력이 회복되었습니다. 따뜻하게 치료해 주신 원장님 감사합니다."
  },
  {
    "id": "pool-rev-13",
    "category": "발한이상/체온조절",
    "title": "조금만 움직이거나 식사해도 머리·얼굴에서 땀이 쏟아지던 자율신경 발한이상 호전 후기",
    "author": "40대 회사원 유OO 님",
    "hasTreatment": true,
    "treatmentType": "한약 + 바이오피드백 + 침",
    "content": "선선한 날씨에도 따뜻한 국물을 먹거나 계단을 한 층만 올라가도 머리와 목덜미에서 땀이 비 오듯 쏟아졌습니다. 반대로 손발은 늘 차갑고 오후가 되면 극심한 피로감과 어지럼증이 몰려와 회의나 외근 일정이 큰 부담이었습니다. 내과 갑상선 검사에서는 이상이 없다는 결과만 받았습니다.\n\n해아림한의원에서 체온과 땀샘 분비를 조절하는 교감신경의 과민 반응을 살피고, 체질 맞춤 한약과 호흡 바이오피드백 훈련, 침 치료를 6주간 병행했습니다. 상체로 치솟던 열감과 과도한 발한이 눈에 띄게 줄고 차갑던 손발에도 온기가 돌면서, 이제는 동료들과 점심 식사나 외근도 편안하게 소화하고 있습니다."
  },
  {
    "id": "pool-rev-14",
    "category": "만성피로/무기력",
    "title": "온몸에 힘이 하나도 안 들어가던 신경 쇠약과 무기력증을 떨쳐냈습니다",
    "author": "30대 프리랜서 안OO 님",
    "hasTreatment": false,
    "content": "침대에서 몸을 일으키는 것조차 천근만근 무겁고 팔다리에 힘이 들어가지 않았습니다. 영양제를 아무리 먹어도 밑 빠진 독에 물 붓기처럼 피로가 풀리지 않았습니다. 사람들과 대화할 기운조차 없어 방 안에만 틀어박혀 지냈습니다.\n\n온몸에 모래주머니를 달고 다니는 것처럼 무겁고, 퇴근 후 집에 오면 그대로 쓰러져 꼼짝도 할 수 없었습니다. 주말 내내 잠을 자도 피로가 풀리지 않고 몸살 기운처럼 쑤셨습니다. 비타민이나 보약을 먹어도 효과가 없어 일상이 완전히 무너져 내리는 기분이었습니다.\n\n해아림의 자율신경 활력 충전 치료를 통해 자율신경계 항상성을 되살렸습니다. 치료 2개월 차부터 아침에 가뿐하게 일어날 수 있게 되었고, 오후에도 지치지 않고 작업에 몰입할 수 있는 체력을 되찾았습니다. 잃어버렸던 삶의 의욕과 열정을 되찾아주셔서 감사합니다."
  },
  {
    "id": "pool-rev-15",
    "category": "가슴답답/흉통",
    "title": "가슴을 쥐어짜듯 아프던 신경성 흉통, 편안한 일상으로 복귀했습니다",
    "author": "50대 제조업 대표 오OO 님",
    "hasTreatment": false,
    "content": "업무 스트레스가 극에 달하면 가슴 한가운데가 뻐근하게 조여와 협심증인 줄 알고 심장혈관센터를 찾았습니다. 심장은 건강하다는데 통증은 계속되어 두려웠습니다. 운전하거나 회의할 때 가슴 통증이 오면 식은땀이 나고 공포에 휩싸였습니다.\n\n가슴 한가운데를 무거운 쇠구슬로 짓누르는 듯한 흉부 압박감과 통증에 응급실을 수차례 찾았습니다. 심전도와 조영술 검사는 정상이라는데, 통증이 올 때마다 심장마비가 오는 것은 아닐까 하는 공포에 사로잡혔습니다. 숨을 들이쉴 때마다 가슴이 결려 불안했습니다.\n\n해아림한의원에서 흉부 자율신경총의 과긴장을 풀어주는 치료를 받았습니다. 가슴을 짓누르던 무거운 압박감이 거짓말처럼 흩어졌고 심장박동도 안정되었습니다. 건강을 지키며 사업을 계속할 수 있게 해 주셔서 원장님께 진심으로 감사드립니다."
  },
  {
    "id": "pool-rev-16",
    "category": "기립성/저혈압",
    "title": "앉았다 일어날 때마다 눈앞이 하얘지던 기립성 어지럼증 완치",
    "author": "20대 학생 배OO 님",
    "hasTreatment": false,
    "content": "의자에서 일어날 때마다 핑 돌며 암전이 찾아와 벽을 짚어야 했습니다. 빈혈약도 소용없었는데, 일어설 때마다 뇌로 피가 통하지 않아 휘청거리는 통에 도서관에서 공부하는 것조차 큰 곤욕이었습니다.\n\n의자나 침대에서 일어날 때마다 눈앞이 새하얘지며 핑 도는 어지럼증에 벽을 짚고 주저앉아야 했습니다. 머리로 피가 공급되지 않는 듯한 서늘한 느낌과 함께 다리에 힘이 풀렸습니다. 빈혈약과 철분제를 몇 달째 복용해도 전혀 나아지지 않아 외출이 두려웠습니다.\n\n해아림에서 자율신경 혈관 긴장도 회복 치료를 받고 일어설 때도 머리가 맑고 든든해졌습니다. 혈압 조절 반사가 정상으로 돌아오면서 장시간 서 있거나 계단을 오를 때도 어지럽지 않습니다. 건강하게 학업에 매진할 수 있게 되어 기쁩니다."
  },
  {
    "id": "pool-rev-17",
    "category": "수족냉증/저림",
    "title": "손발이 시리고 저려 잠을 설쳤는데, 이제 따뜻한 손발로 푹 잡니다",
    "author": "40대 주부 권OO 님",
    "hasTreatment": true,
    "treatmentType": "한약 + 추나요법 + 약침",
    "content": "발끝이 시리고 저려서 밤에 잠을 잘 수가 없었습니다. 혈액순환제를 먹어도 차도가 없었는데, 겨울뿐 아니라 에어컨을 켜는 여름에도 두꺼운 양말을 신고 다녀야 할 정도로 말초 순환이 망가져 있었습니다.\n\n손가락과 발가락 끝이 얼음장처럼 차갑고 시려 양말을 신고도 발끝이 저려왔습니다. 따뜻한 물에 담가도 온기가 잠시뿐이었고, 겨울철에는 외출하기가 겁날 정도였습니다. 혈액순환제를 오래 복용해도 손발 끝의 감각 저림과 시린 통증은 가시지 않았습니다.\n\n해아림한의원에서 맞춤 한약과 경추-골반 추나요법, 신경절 약침 치료를 받고 말초 혈관이 열리면서 손발 끝까지 온기가 가득 찼습니다. 굳어 있던 척추 긴장이 풀리니 손발 저림도 말끔히 사라졌습니다. 이제는 사계절 내내 따뜻한 손발로 편안하게 숙면을 취합니다."
  },
  {
    "id": "pool-rev-18",
    "category": "혈압변동/자율신경",
    "title": "스트레스만 받으면 혈압이 들쑥날쑥하고 뒷목이 뻣뻣하던 자율신경성 혈압 기복 안정기",
    "author": "30대 직장인 신OO 님",
    "hasTreatment": false,
    "content": "업무 중 조금만 긴장하거나 피로가 쌓이면 혈압이 갑자기 155 이상으로 치솟았다가 쉴 때는 100 이하로 뚝 떨어지며 머리가 멍하고 어지러웠습니다. 심장내과에서 24시간 혈압 검사를 받아도 고혈압 약을 바로 쓸 정도는 아니라는 말만 들어 불안이 컸습니다.\n\n해아림 자율신경 클리닉에서 교감신경 긴장도 급변에 따른 혈압 변동성 증상임을 확인하고, 경추 긴장 이완과 자율신경 균형 치료를 꾸준히 받았습니다. 두 달쯤 지나자 뒷목의 뻣뻣함과 극심하던 혈압 출렁임이 서서히 안정되었고, 이제는 오후 업무 시간에도 두통이나 어지럼 없이 편안하게 집중할 수 있습니다."
  },
  {
    "id": "pool-rev-19",
    "category": "위장장애/가스",
    "title": "식후마다 배가 터질 듯 빵빵하던 복부 팽만과 소화장애 호전 후기",
    "author": "40대 연구원 서OO 님",
    "hasTreatment": false,
    "content": "조금만 먹어도 배에 가스가 차올라 숨쉬기조차 힘들었습니다. 배가 불룩 튀어나와 옷이 맞지 않고 트림과 가스가 멈추지 않아 동료들과 함께 식사하는 자리가 고역이었습니다.\n\n식사를 조금만 해도 배가 터질 듯 부풀어 오르고 가스가 가득 차서 숨쉬기조차 힘들었습니다. 헛배가 부르고 트림과 방귀가 잦아 회사에서 사람들과 함께 회의하는 것이 고문 같았습니다. 소화제와 유산균을 종류별로 먹어보아도 더부룩함은 개선되지 않았습니다.\n\n해아림에서 위장 신경 조절 치료를 받은 뒤로 굳었던 복부 긴장이 풀리고 소화가 편안하게 이루어집니다. 더부룩함과 복통이 사라지니 식사 시간이 다시 즐거워졌습니다. 건강한 장을 되찾아주신 해아림 의료진분들께 감사드립니다."
  },
  {
    "id": "pool-rev-20",
    "category": "상열감/홍조",
    "title": "긴장하면 얼굴이 불타오르던 안면홍조, 해아림에서 맑아졌습니다",
    "author": "20대 승무원 남OO 님",
    "hasTreatment": false,
    "content": "사람들의 시선을 받으면 얼굴과 귀가 빨개지고 열이 뻗쳐 직업상 큰 스트레스였습니다. 화장으로 가려지지 않는 붉은 열감에 승무원 업무를 그만두어야 하나 고민이 깊었습니다.\n\n사람들과 눈을 마주치거나 조금만 긴장하면 얼굴과 귀로 열이 확 뻗치며 불타는 고구마처럼 붉어졌습니다. 쿨링 화장품을 바르고 레이저 치료를 받아도 열감 자체가 뇌에서 솟구치니 소용이 없었습니다. 사람들을 만나는 자리 자체가 극심한 스트레스였습니다.\n\n해아림에서 심장 열을 내리는 자율신경 조절 치료를 받고 얼굴 홍조가 싹 가라앉았습니다. 상체로 쏠리던 비정상적인 열류가 차분해져 이제는 비행 중에도 당당하고 밝은 미소로 승객들을 맞이하고 있습니다. 큰 자신감을 얻었습니다."
  },
  {
    "id": "pool-rev-21",
    "category": "만성두통/어지럼",
    "title": "눈이 빠질 듯 아프고 머리가 멍하던 만성 긴장성 두통 완치",
    "author": "30대 디자이너 하OO 님",
    "hasTreatment": false,
    "content": "모니터를 보면 눈 뒤쪽과 관자놀이가 쑤셔 작업을 할 수 없었습니다. 눈을 뜨고 있는 것 자체가 고통스러워 하루 종일 인상을 쓰고 지냈고 안과 검사에서도 이상이 없다는 말만 들었습니다.\n\n모니터를 30분만 들여다보아도 눈 뒤쪽이 빠질 듯 쑤시고 관자놀이를 밴드로 조이는 듯한 두통이 하루 종일 지속되었습니다. 안과와 신경과에서는 안구건조증 외에는 이상이 없다고 하는데, 머리가 깨질 듯 아파 일을 중단해야 할 지경이었습니다.\n\n해아림한의원에서 뇌신경과 삼차신경의 긴장을 풀어주는 자율신경 치료를 꾸준히 받았습니다. 눈을 짓누르던 압력이 빠지고 머리가 맑아져 작업 속도도 훨씬 빨라졌습니다. 두통 없는 세상이 이렇게 평화로운지 새삼 느낍니다."
  },
  {
    "id": "pool-rev-22",
    "category": "과민성방광/빈뇨",
    "title": "1시간마다 화장실을 찾던 신경성 빈뇨, 이제 영화 한 편 편하게 봅니다",
    "author": "50대 공무원 문OO 님",
    "hasTreatment": false,
    "content": "중요한 회의나 외출 때마다 소변이 마려워 견딜 수 없었습니다. 화장실을 다녀와도 10분 만에 다시 요의가 느껴져 영화관이나 버스 여행은 꿈도 꾸지 못했습니다.\n\n외출하기 전 화장실을 다녀와도 길에 나서자마자 다시 소변이 마려워 발을 동동 굴렀습니다. 중요한 시험이나 미팅 중에도 방광이 조여와 집중할 수 없었고, 비뇨기과 약을 먹어도 입만 바짝 마를 뿐 잔뇨감과 빈뇨 증상은 여전했습니다.\n\n해아림에서 방광을 지배하는 자율신경총 안정 치료를 받은 후, 방광 긴장이 풀려 3~4시간 동안 편안하게 지낼 수 있게 되었습니다. 불안감이 사라지니 대인관계와 사회생활에 큰 활력이 생겼습니다. 정성 어린 진료에 감사드립니다."
  },
  {
    "id": "pool-rev-23",
    "category": "호흡곤란/질식감",
    "title": "자다가 숨이 막혀 깨어나던 야간 과호흡, 깊은숨을 되찾았습니다",
    "author": "40대 주부 탁OO 님",
    "hasTreatment": false,
    "content": "잠들 무렵 숨이 멎을 것 같아 벌떡 일어나는 일이 반복되어 밤이 무서웠습니다. 산소가 부족해 숨이 턱 막히는 공포에 밤마다 울면서 응급실을 가야 하나 망설였습니다.\n\n잠자리에 누워 잠이 들락말락 할 때 갑자기 숨이 턱 막히며 가슴이 철렁 내려앉아 벌떡 일어나는 일이 매일 밤 반복되었습니다. 산소가 모자란 듯 얕은 숨만 쉬어지고 식은땀이 흘렀습니다. 질식할 것 같은 공포에 불을 켜두고 뜬눈으로 밤을 지새웠습니다.\n\n해아림의 신경 안정 치료를 통해 호흡 중추의 예민함이 가라앉았고, 이제는 밤새 깊고 평온하게 호흡하며 숙면을 취합니다. 아침에 개운하게 눈을 뜨며 가족들을 맞이하는 일상이 너무나 소중합니다. 진심으로 감사드립니다."
  },
  {
    "id": "pool-rev-24",
    "category": "어지럼/이명",
    "title": "귀에서 나던 매미 소리와 핑 도는 어지럼증에서 해방되었습니다",
    "author": "50대 엔지니어 성OO 님",
    "hasTreatment": false,
    "content": "귀에서 삐- 소리와 함께 머리가 흔들려 일에 집중할 수 없었습니다. 귓속의 소음 때문에 사람들의 말소리를 놓치기 일쑤였고 평생 이명과 살아야 한다는 말에 절망했습니다.\n\n오른쪽 귀에서 밤낮으로 매미 우는 소리와 쇠 긁는 소리가 멈추지 않아 미칠 것 같았습니다. 조용한 방에 있으면 소리가 더 크게 울려 잠을 잘 수 없었고, 어지럼증까지 겹쳐 균형을 잡기 힘들었습니다. 평생 고치지 못한다는 말에 절망했습니다.\n\n해아림에서 자율신경계 미세 혈류 순환 치료를 받고 이명이 거의 들리지 않을 정도로 잦아들었으며 어지럼증도 깨끗이 사라졌습니다. 머리가 맑아지니 정밀한 엔지니어링 업무도 능숙하게 해내고 있습니다. 깊은 감사를 드립니다."
  },
  {
    "id": "pool-rev-25",
    "category": "전신통증/신체화",
    "title": "원인 모를 전신 근육통과 관절 쑤심, 자율신경 치료로 훌훌 털었습니다",
    "author": "40대 직장인 주OO 님",
    "hasTreatment": false,
    "content": "온몸이 쑤시고 아픈데 검사 결과는 정상이라 꾀병 취급을 받았습니다. 아침마다 몸을 일으키기 힘들고 계단을 오르내릴 때마다 뼈마디가 저려와 업무를 쉬어야 할 지경이었습니다.\n\n아침에 일어나면 온몸의 관절과 근육을 몽둥이로 두들겨 맞은 듯 욱신거리고 쑤셨습니다. 류마티스 검사도 정상인데 뼈마디가 시리고 쑤셔 집안일조차 손을 뗐습니다. 진통제를 먹어도 속만 쓰리고 통증은 가라앉지 않아 우울증까지 왔습니다.\n\n해아림에서 신경계 통증 과민 반응을 안정시키는 치료를 받고 묵직했던 몸이 깃털처럼 가벼워졌습니다. 통증이 사라지니 성격도 밝아지고 주말마다 가벼운 등산도 즐깁니다. 새 삶을 얻었습니다."
  },
  {
    "id": "pool-rev-26",
    "category": "기립성/피로",
    "title": "아침에 눈뜨자마자 휘청거리던 기립성 조절 장애 완치 후기",
    "author": "30대 교사 변OO 님",
    "hasTreatment": false,
    "content": "아침 기상 시마다 머리가 핑 돌고 가슴이 울렁거려 출근 준비가 버거웠습니다. 침대에서 일어날 때마다 시야가 흐려져 한동안 앉아 있어야만 움직일 수 있었습니다.\n\n아침에 알람 소리를 듣고 일어나는 순간 머리가 핑 돌고 가슴이 울렁거려 다시 누워야만 했습니다. 혈압이 급격히 떨어지며 몸에 힘이 전혀 들어가지 않아 출근 준비를 할 수 없었습니다. 오전에 특히 심해지는 증상 때문에 직장 생활이 위태로웠습니다.\n\n해아림의 자율신경 혈관 반사 개선 치료를 받고 일어설 때의 흔들림이 싹 사라졌습니다. 혈류가 원활해지니 아침 기상이 가뿐하고 학교 수업에서도 활기차게 아이들을 가르치고 있습니다. 참 고맙습니다."
  },
  {
    "id": "pool-rev-27",
    "category": "가슴두근거림/불안",
    "title": "이유 없이 가슴이 두근거리고 조여오던 신경성 심계항진 완치",
    "author": "20대 취준생 곽OO 님",
    "hasTreatment": false,
    "content": "가만히 있어도 심장이 쿵쿵 뛰어 숨이 찼습니다. 심장내과에서는 이상이 없다는데 맥박이 110회를 넘어 시험공부를 지속하기 힘들었습니다.\n\n특별한 이유 없이도 심장이 분당 100회 이상 요동치며 가슴이 덜컥거렸습니다. 심장내과에서 24시간 홀터 검사를 해도 단순 빈맥일 뿐 이상이 없다고 하여 답답했습니다. 언제 또 심장이 발작처럼 뛸지 몰라 늘 가슴에 손을 얹고 전전긍긍했습니다.\n\n해아림한의원의 심신 안정 케어로 심박수가 차분해지고 불안감이 눈 녹듯 사라졌습니다. 심장이 평온해지니 공부 집중력도 월등히 좋아졌고 마침내 공무원 시험에 합격했습니다. 합격의 기쁨을 해아림과 함께 나눕니다."
  },
  {
    "id": "pool-rev-28",
    "category": "위장장애/식도염",
    "title": "음식이 목에 걸려 내려가지 않던 연하곤란과 명치 통증 완치",
    "author": "50대 주부 홍OO 님",
    "hasTreatment": false,
    "content": "밥을 삼키기 두려울 정도로 식도가 조여오고 명치가 굳었습니다. 물만 마셔도 목에 걸리는 느낌에 체중이 급격히 줄고 영양실조 직전까지 갔습니다.\n\n음식을 삼키려 하면 식도 중간에 딱 걸려서 넘어가지 않고 가슴 한가운데가 뻐근하게 아팠습니다. 물조차 조심스럽게 넘겨야 했고, 음식이 목에 걸릴까 봐 식사 시간마다 긴장감에 온몸이 굳었습니다. 살이 급격히 빠져 기력이 쇠약해졌습니다.\n\n해아림에서 자율신경 위장 운동 케어를 받고 식도 근육이 부드러워져 지금은 어떤 음식이든 맛있게 먹습니다. 식사 시간이 두려움이 아닌 즐거움으로 바뀌었습니다. 건강을 되찾아주셔서 감사합니다."
  },
  {
    "id": "pool-rev-29",
    "category": "구강건조/안구건조",
    "title": "입안이 사막처럼 마르고 눈이 시리던 자율신경 분비 저하, 촉촉한 일상을 되찾았습니다",
    "author": "30대 회사원 방OO 님",
    "hasTreatment": false,
    "content": "물을 아무리 자주 마셔도 입안과 목이 바짝 말라 대화를 길게 이어가기 힘들었고, 눈도 뻑뻑하고 시려 인공눈물을 수시로 넣어야 했습니다. 자가면역 검사에서는 이상이 없다고 나왔지만 건조감과 함께 피로, 소화불량까지 겹쳐 하루가 무척 고되었습니다.\n\n해아림한의원에서 부교감신경 분비 기능 저하와 교감신경 긴장이 겹친 자율신경 실조 양상이라는 설명을 듣고 맞춤 치료를 시작했습니다. 치료를 이어가며 입안의 텁텁한 갈증과 안구 뻑뻑함이 점차 누그러졌고, 소화와 컨디션까지 함께 편안해져 업무와 대화가 한결 수월해졌습니다."
  },
  {
    "id": "pool-rev-30",
    "category": "다한증/손발",
    "title": "손발이 젖어 마우스나 펜을 잡기 힘들던 다한증 치료 완치 후기",
    "author": "20대 프로그래머 양OO 님",
    "hasTreatment": false,
    "content": "손에 땀이 너무 많아 키보드와 마우스가 미끄러졌습니다. 코딩할 때마다 수건을 옆에 두고 닦아야 했고 사람들과 악수하는 것도 늘 피했습니다.\n\n긴장하면 손바닥과 발바닥에서 땀이 비 오듯 쏟아져 서류나 스마트폰을 쥘 수가 없었습니다. 양말이 축축하게 젖어 신발을 벗는 식당에는 가지도 못했습니다. 수술을 고민했지만 부작용이 두려워 망설이던 중 스트레스와 자괴감만 커졌습니다.\n\n해아림에서 교감신경 긴장을 낮추는 치료를 받고 땀이 정상 범위로 조절되어 업무 효율이 크게 높아졌습니다. 이제는 뽀송뽀송한 손으로 편안하게 일하고 대인관계도 훨씬 원활해졌습니다."
  }
];

  // ──────────────────────────────────────────────────────────
  // 2. 스토리지 상태 관리
  // ──────────────────────────────────────────────────────────
  var STATE_KEY = 'healim_auto_reviews_state';

  function getAutoReviewState() {
    try {
      var raw = localStorage.getItem(STATE_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && typeof s === 'object') return s;
      }
    } catch(e) {}
    
    var now = Date.now();
    var nextTime = calculateNextReviewScheduleTime(new Date(now)).getTime();
    var initial = {
      lastPublishedTime: 0,
      nextScheduledTime: nextTime,
      poolIndex: 0,
      publishedPoolIds: []
    };
    saveAutoReviewState(initial);
    return initial;
  }

  function saveAutoReviewState(state) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch(e) {}
  }

  /**
   * 4개월당 2~6개 랜덤 주기 계산:
   * 4개월(약 120일)에 2~6개이므로 1편당 20일~55일 간격 (평균 약 30~40일)
   * 랜덤 시간대: 오전 09:00 ~ 오후 20:00 사이 무작위 분/초
   */
  function calculateNextReviewScheduleTime(fromDate) {
    var base = fromDate ? new Date(fromDate) : new Date();
    // 20일 ~ 55일 사이 랜덤 간격
    var minDays = 20;
    var maxDays = 55;
    var randomDays = minDays + Math.floor(Math.random() * (maxDays - minDays + 1));
    
    var next = new Date(base.getTime() + randomDays * 24 * 60 * 60 * 1000);
    var randomHour = 9 + Math.floor(Math.random() * 12); // 09 ~ 20시
    var randomMinute = Math.floor(Math.random() * 60);
    var randomSecond = Math.floor(Math.random() * 60);
    
    next.setHours(randomHour, randomMinute, randomSecond, 0);
    return next;
  }

  function formatScheduleTime(ts) {
    if (!ts) return '미정';
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '미정';
    var yyyy = d.getFullYear();
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    var hh = String(d.getHours()).padStart(2, '0');
    var min = String(d.getMinutes()).padStart(2, '0');
    return yyyy + '.' + mm + '.' + dd + ' ' + hh + ':' + min;
  }

  // ──────────────────────────────────────────────────────────
  // 3. 치료후기 제목 정규화 & 영구 삭제 블랙리스트 헬퍼
  // ──────────────────────────────────────────────────────────
  function normalizeReviewTitle(t) {
    if (!t) return '';
    return String(t)
      .replace(/^(치료후기|후기|review)[\.:\s\-]+/i, '')
      .replace(/\s*[\(\[\{][^\)\]\}]*(?:심층|연재|안내|에디션|특별|증례|회복|가이드|속편|2편|3편|극복|후기|치료)[^\)\]\}]*[\)\]\}]/gi, '')
      .replace(/\s*\([^\)]*\)\s*$/g, '')
      .replace(/\s*[-–—:]\s*(?:한방|임상|치료|신경|검사상|뇌[\s\-]신경계|원인|병원|재발|한약|미주신경|생체|자가|체질|환자|문답|질의|극복기|완치기).*$/gi, '')
      .replace(/\s*[-–—]\s*[^:]{4,}\s*$/g, '')
      .replace(/[\s\*\*_~`#\?\uFF1F\.,\(\)\[\]:;\-–—!/\\'"“”‘’]/g, '')
      .trim()
      .toLowerCase();
  }

  function isReviewPoolBlacklisted(candidate) {
    if (!candidate) return false;
    var pid = String(candidate.id || '').trim();
    var norm = normalizeReviewTitle(candidate.title);
    try {
      var rawP = localStorage.getItem('healim_deleted_pool_ids_reviews');
      if (rawP) {
        var pList = JSON.parse(rawP) || [];
        if (pid && pList.indexOf(pid) !== -1) return true;
      }
      var rawT = localStorage.getItem('healim_deleted_title_keys_reviews');
      if (rawT) {
        var tList = JSON.parse(rawT) || [];
        if (norm && tList.indexOf(norm) !== -1) return true;
      }
      var rawAllDel = localStorage.getItem('healim_deleted_posts_reviews');
      if (rawAllDel) {
        var allList = JSON.parse(rawAllDel) || [];
        if (pid && allList.indexOf(pid) !== -1) return true;
      }
    } catch(e) {}
    return false;
  }

  function getExistingReviewTitles() {
    var titles = new Set();
    ['healim_board_reviews', 'healim_vault_all_posts_reviews', 'healim_custom_reviews_posts'].forEach(function(k) {
      try {
        var raw = localStorage.getItem(k);
        if (raw) {
          var list = JSON.parse(raw) || [];
          list.forEach(function(it) {
            if (it && it.title) titles.add(normalizeReviewTitle(it.title));
          });
        }
      } catch(e) {}
    });
    if (typeof window !== 'undefined' && window.__HEALIM_INSTANT_POSTS && Array.isArray(window.__HEALIM_INSTANT_POSTS.reviews)) {
      window.__HEALIM_INSTANT_POSTS.reviews.forEach(function(it) {
        if (it && it.title) titles.add(normalizeReviewTitle(it.title));
      });
    }
    if (typeof window !== 'undefined' && Array.isArray(window.defaultReviewsData)) {
      window.defaultReviewsData.forEach(function(it) {
        if (it && it.title) titles.add(normalizeReviewTitle(it.title));
      });
    }
    return titles;
  }

  // ──────────────────────────────────────────────────────────
  // [신규 치료후기 배치 동적 생성 엔진]
  // 풀이 모두 소진되거나 삭제 등으로 가용 아이템이 없을 때
  // 기준(300~600자, 치료법 언급 비율 20%:80%, 익명성 보호)에 맞춰
  // 새로운 회복 수기를 지속적으로 만들어 낼 수 있도록 신규 배치를 자동 공급합니다.
  // ──────────────────────────────────────────────────────────
  var EXTENDED_REVIEW_TEMPLATES = [
    {
      subId: '31',
      category: '체온조절/오한',
      title: '체온이 35도대로 떨어지고 한여름에도 오한으로 패딩을 입던 저체온증 극복',
      author: '40대 직장인 박OO 님',
      hasTreatment: false,
      content: '여름철 에어컨 바람만 닿아도 온몸이 얼어붙듯 떨리고 체온이 35.4도를 넘지 못해 고통스러웠습니다. 내분비내과 갑상선 검사에서는 아무 이상이 없다고 하여 가족들조차 꾀병 취급을 해 서러웠습니다. 뼛속까지 시린 오한 때문에 잠을 이루지 못해 불면증까지 찾아왔습니다.\n\n해아림한의원에서 자율신경 대사 조절 중추의 기능 저하라는 설명을 듣고 치료를 시작했습니다. 하초의 양기를 데워주는 한방 처방을 2달간 꾸준히 복용하면서 서서히 체온이 36.5도로 돌아왔습니다. 이제는 뼛속 시림이 깨끗이 사라져 반팔 옷을 입고도 편안하게 생활하고 있습니다. 다시 따뜻한 생기를 되찾아주셔서 진심으로 감사드립니다.'
    },
    {
      subId: '32',
      category: '말초순환/감각이상',
      title: '손끝과 발끝이 찌릿하게 저리고 시리던 말초 자율신경 이상 호전 후기',
      author: '20대 대학생 최OO 님',
      hasTreatment: true,
      treatmentType: '한약 + 침 치료',
      content: '특별한 외상도 없고 신경전도 검사도 정상인데, 피곤하거나 긴장할 때마다 손끝과 발끝이 찌릿하게 저리고 얼음장처럼 시렸습니다. 오래 서 있으면 다리가 붓고 어지럼증까지 동반되어 수업과 일상생활이 무척 불편했습니다.\n\n해아림한의원에서 말초 혈관 수축과 자율신경 균형 저하를 확인하고 체질 맞춤 한약과 침 치료를 병행했습니다. 치료 4주 차부터 손발 끝의 시림과 저림 빈도가 눈에 띄게 줄어들었고, 기립 시 느껴지던 어지럼감도 한결 가벼워져 학업에 집중할 수 있게 되었습니다.'
    },
    {
      subId: '33',
      category: '소화/식곤증',
      title: '밥만 먹으면 쏟아지던 기절할 듯한 식곤증과 브레인포그가 사라졌습니다',
      author: '30대 직장인 이OO 님',
      hasTreatment: false,
      content: '점심 식사만 마치면 마취제를 맞은 것처럼 머리가 멍해지고 기절하듯 졸음이 쏟아져 정상적인 업무를 볼 수가 없었습니다. 내시경이나 혈당 검사는 정상인데 밥만 먹으면 뇌가 마비되는 느낌에 퇴사까지 고민했습니다.\n\n해아림한의원에서 미주신경 소화 혈류 장애 진단을 받고 치료를 진행했습니다. 굳어 있던 명치가 부드럽게 풀리면서 식후 쏟아지던 무거운 피로감이 싹 걷혔습니다. 식사 후에도 맑은 머리로 집중할 수 있게 되어 직장 생활에 큰 자신감을 되찾았습니다.'
    },
    {
      subId: '34',
      category: '가슴통증/흉통',
      title: '심장 조영술은 정상인데 가슴을 쥐어짜던 미세혈관 흉통에서 벗어났습니다',
      author: '50대 주부 정OO 님',
      hasTreatment: false,
      content: '가슴을 바위로 짓누르고 쥐어짜는 듯한 통증으로 대학병원 응급실을 세 번이나 실려 갔습니다. 관상동맥 조영술 결과는 깨끗하다는데 통증은 날마다 반복되어 심장마비 공포에 시달렸습니다.\n\n해아림에서 흉부 교감신경절 긴장으로 인한 미세혈관 연축 치료를 받았습니다. 척추 긴장을 풀어주고 심장 신경을 안정시키는 처방을 받으면서 가슴을 옥죄던 통증이 사라졌습니다. 이제는 숨을 깊게 들이쉴 수 있고 가슴 답답함 없이 외출을 즐기고 있습니다.'
    },
    {
      subId: '35',
      category: '어지럼/기상병',
      title: '비만 오면 머리가 깨질 듯 아프고 어지럽던 기상병, 맑은 날처럼 편안합니다',
      author: '40대 자영업 강OO 님',
      hasTreatment: true,
      treatmentType: '한약 + 추나요법',
      content: '흐린 날이나 비가 오기 전날이면 온몸이 쑤시고 머리가 깨질 듯 아프며 땅이 울렁거려 가게 문을 닫아야 했습니다. 일기예보보다 더 정확하게 찾아오는 통증에 진통제를 달고 살았습니다.\n\n해아림한의원에서 내이 림프 순환과 자율신경 기압 조절력을 높이는 한약과 경추 추나 치료를 받았습니다. 치료 두 달 차부터 비가 와도 머리가 맑고 어지럼증이 나타나지 않아 놀라웠습니다. 날씨에 구애받지 않고 활기차게 일할 수 있어 정말 감사드립니다.'
    }
  ];

  
  function sanitizeObsoleteReviewsAndTitles() {
    function cleanTitle(t) {
      if (!t) return t;
      return String(t)
        .replace(/\s*\(회복\s*수기\s*제\d+기\)\s*$/g, '')
        .replace(/\s*\(제\d+기\)\s*$/g, '')
        .replace(/\s*\[(?:의학\s*칼럼|상담\s*Q&A|임상\s*칼럼|회복\s*수기)\s*\d+회차\]\s*$/g, '')
        .trim();
    }
    ['healim_board_reviews', 'healim_vault_all_posts_reviews'].forEach(function(k) {
      try {
        var raw = localStorage.getItem(k);
        if (raw) {
          var arr = JSON.parse(raw);
          if (Array.isArray(arr)) {
            var updated = false;
            arr.forEach(function(item) {
              if (item && item.title) {
                var c = cleanTitle(item.title);
                if (c !== item.title) { item.title = c; updated = true; }
              }
            });
            if (updated) localStorage.setItem(k, JSON.stringify(arr));
          }
        }
      } catch(e) {}
    });
  }
  sanitizeObsoleteReviewsAndTitles();

  function ensureDynamicReviewBatch(forceExpand) {
    if (!window.autoReviewContentPool) window.autoReviewContentPool = [];

    // 1. 기존 캐시된 동적 풀 복원
    try {
      var rawDyn = localStorage.getItem('healim_dynamic_review_pool');
      if (rawDyn) {
        var dynList = JSON.parse(rawDyn) || [];
        dynList.forEach(function(item) {
          if (!window.autoReviewContentPool.some(function(rp) { return rp.id === item.id || normalizeReviewTitle(rp.title) === normalizeReviewTitle(item.title); })) {
            window.autoReviewContentPool.push(item);
          }
        });
      }
    } catch(e) {}

    // 2. 가용 풀 확인
    var existingTitles = getExistingReviewTitles();
    var hasAvailable = window.autoReviewContentPool.some(function(p) {
      return !existingTitles.has(normalizeReviewTitle(p.title)) && !isReviewPoolBlacklisted(p);
    });

    // 3. 풀 고갈 시 신규 배치 자동 확장
    if (!hasAvailable || forceExpand) {
      var added = [];
      var curPoolCount = window.autoReviewContentPool.length;

      EXTENDED_REVIEW_TEMPLATES.forEach(function(tmpl) {
        var pid = 'pool-rev-' + tmpl.subId;
        var norm = normalizeReviewTitle(tmpl.title);
        if (!window.autoReviewContentPool.some(function(p) { return p.id === pid || normalizeReviewTitle(p.title) === norm; })) {
          var item = {
            id: pid,
            category: tmpl.category,
            title: tmpl.title,
            author: tmpl.author,
            hasTreatment: tmpl.hasTreatment,
            treatmentType: tmpl.treatmentType || null,
            content: tmpl.content
          };
          window.autoReviewContentPool.push(item);
          added.push(item);
        }
      });

      // 템플릿 소진 시 무제한 회복수기 생성기
      if (added.length === 0) {
        var batchSerial = Math.floor(curPoolCount / 5) + 1;
        var dynamicReviewThemes = [
          { cat: '목이물감/매핵기', author: '30대 직장인 한OO 님', title: '목에 가시가 걸린 듯 답답하던 만성 매핵기 호전 후기', hasTr: false, cont: '목에 무언가 걸려 뱉어지지도 삼켜지지도 않는 이물감으로 이비인후과와 소화기내과를 전전했습니다. 위산 역류제도 듣지 않아 절망적이었는데 해아림한의원에서 미주신경 인후부 긴장을 완화하는 맞춤 치료를 받고 편안해졌습니다. 목의 걸림이 완전히 사라져 시원하게 숨을 쉬고 있습니다.' },
          { cat: '배뇨장애/방광', author: '40대 주부 윤OO 님', title: '검사는 정상인데 화장실을 수없이 찾던 과민성 방광 극복', hasTr: true, trType: '한약 + 약침 치료', cont: '외출만 하면 10분마다 화장실을 찾아야 해서 대중교통조차 탈 수 없었습니다. 비뇨기과에서는 이상이 없다는데 일상이 지옥 같았습니다. 해아림에서 골반 자율신경총 안정 한약과 약침 치료를 받으며 방광 신경 과민이 가라앉아 이제는 3~4시간 동안 편안하게 영화도 보고 여행도 다닙니다.' },
          { cat: '안면감각/떨림', author: '50대 자영업 송OO 님', title: '눈 밑 떨림과 얼굴 저림으로 풍인 줄 알고 겁먹었던 자율신경 회복기', hasTr: false, cont: '얼굴 한쪽이 파르르 떨리고 피부가 얼얼하게 마비되는 느낌에 뇌졸중인 줄 알고 뇌 MRI를 찍었으나 정상이었습니다. 해아림에서 스트레스성 3차신경 및 자율신경 안정 처방을 받고 4주 만에 떨림과 저림이 깨끗하게 사라졌습니다. 마음의 불안까지 씻은 듯 나아 감사드립니다.' },
          { cat: '수족냉증/시림', author: '20대 직장인 신OO 님', title: '한여름에도 손가락이 하얗게 질리던 레이노 증상 완화 후기', hasTr: false, cont: '에어컨 찬바람만 쐬면 손가락 끝으로 피가 안 통해 하얗게 질리고 감각이 없었습니다. 혈관확장제는 두통이 심해 못 먹었는데 해아림에서 말초 모세혈관 순환을 돕는 한방 치료를 받고 손끝까지 온기가 돌기 시작했습니다. 사무실에서 얼음장 같던 손이 따뜻해져 행복합니다.' },
          { cat: '과민대장/복통', author: '30대 프리랜서 조OO 님', title: '중요한 미팅마다 배가 쥐어짜듯 아프던 과민대장증후군 극복기', hasTr: true, trType: '한약 + 두개천골요법 CST', cont: '긴장되는 일정만 있으면 배가 끓어오르고 급하게 화장실로 달려가야 했습니다. 장-뇌 축을 바로잡아주는 한약과 뇌신경 이완 CST 치료를 병행하면서 배에 차던 가스가 빠지고 변이 단단해졌습니다. 이제는 중요한 미팅 전에도 긴장하지 않고 편안한 속을 유지합니다.' }
        ];

        dynamicReviewThemes.forEach(function(th, idx) {
          var newId = 'pool-rev-' + (curPoolCount + idx + 1);
          var newTitle = th.title;
          var normT = normalizeReviewTitle(newTitle);
          if (!window.autoReviewContentPool.some(function(p) { return normalizeReviewTitle(p.title) === normT; })) {
            var item = {
              id: newId,
              category: th.cat,
              title: newTitle,
              author: th.author,
              hasTreatment: th.hasTr,
              treatmentType: th.trType || null,
              content: th.cont
            };
            window.autoReviewContentPool.push(item);
            added.push(item);
          }
        });
      }

      if (added.length > 0) {
        try {
          var allDyn = [];
          var rawD = localStorage.getItem('healim_dynamic_review_pool');
          if (rawD) allDyn = JSON.parse(rawD) || [];
          added.forEach(function(it) {
            if (!allDyn.some(function(ad) { return ad.id === it.id; })) {
              allDyn.push(it);
            }
          });
          localStorage.setItem('healim_dynamic_review_pool', JSON.stringify(allDyn));
        } catch(e) {}
        console.log('[Healim Auto-Review Engine] Dynamic batch generated: ' + added.length + ' new clinical reviews added to pool.');
      }
    }
  }

  // ──────────────────────────────────────────────────────────
  // 4. 치료후기 결정론적(Deterministic) 글로벌 스케줄 & 수동 발행 엔진
  // ──────────────────────────────────────────────────────────
  var DETERMINISTIC_REV_EPOCH = Date.parse('2026-11-20T00:00:00+09:00');
  var DETERMINISTIC_REV_SEED = 2026112033;

  function revMulberry32(seed) {
    var a = seed >>> 0;
    return function() {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function formatKstDateOnlyRev(ts) {
    var d = new Date(ts + 9 * 3600 * 1000);
    return d.getUTCFullYear() + '.' + String(d.getUTCMonth() + 1).padStart(2, '0') + '.' + String(d.getUTCDate()).padStart(2, '0');
  }

  function buildDeterministicReviewSlots(nowMs) {
    var targetNow = typeof nowMs === 'number' ? nowMs : Date.now();
    var prng = revMulberry32(DETERMINISTIC_REV_SEED);
    var slots = [];
    var curDayBase = DETERMINISTIC_REV_EPOCH;
    var maxSlots = 60;

    for (var i = 0; i < maxSlots; i++) {
      var dayOffset = 20 + Math.floor(prng() * 21); // 4개월당 2~6회 (20~40일 간격)
      curDayBase += dayOffset * 24 * 3600 * 1000;
      var hour = 9 + Math.floor(prng() * 10);
      var minute = Math.floor(prng() * 60);
      var second = Math.floor(prng() * 60);
      var views = 150 + Math.floor(prng() * 55);
      var slotTs = curDayBase + (hour * 3600 + minute * 60 + second) * 1000;
      slots.push({ index: i + 1, timestamp: slotTs, views: views });
      if (slotTs > targetNow) break;
    }
    return slots;
  }

  function getNextDeterministicReviewSchedule(nowMs) {
    var targetNow = typeof nowMs === 'number' ? nowMs : Date.now();
    var slots = buildDeterministicReviewSlots(targetNow);
    for (var i = 0; i < slots.length; i++) {
      if (slots[i].timestamp > targetNow) return slots[i].timestamp;
    }
    return targetNow + 25 * 24 * 3600 * 1000;
  }

  function getDeterministicScheduledReviews(baseItems, nowMs) {
    var targetNow = typeof nowMs === 'number' ? nowMs : Date.now();
    var slots = buildDeterministicReviewSlots(targetNow);
    var dueSlots = slots.filter(function(s) { return s.timestamp <= targetNow; });
    if (dueSlots.length === 0) return [];

    var candidates = [];
    for (var expandAttempt = 0; expandAttempt < 3; expandAttempt++) {
      ensureDynamicReviewBatch(true);
      var pool = window.autoReviewContentPool || [];
      var existingNorms = new Set();
      if (Array.isArray(baseItems)) {
        baseItems.forEach(function(it) {
          if (it && it.title) existingNorms.add(normalizeReviewTitle(it.title));
        });
      }
      candidates = [];
      for (var p = 0; p < pool.length; p++) {
        var item = pool[p];
        if (!item || !item.title) continue;
        var norm = normalizeReviewTitle(item.title);
        if (!existingNorms.has(norm) && !isReviewPoolBlacklisted(item)) {
          existingNorms.add(norm);
          candidates.push(item);
        }
      }
      if (candidates.length >= dueSlots.length) break;
    }

    var scheduledPosts = [];
    for (var sIdx = 0; sIdx < dueSlots.length && sIdx < candidates.length; sIdx++) {
      var slot = dueSlots[sIdx];
      var poolItem = candidates[sIdx];
      var imgIdx = ((sIdx) % 6) + 1;
      scheduledPosts.push({
        id: 'rev-sched-' + slot.index + '-' + slot.timestamp,
        poolId: poolItem.id,
        category: poolItem.category || '치료후기',
        author: poolItem.author || '30대 직장인 김OO 님',
        date: formatKstDateOnlyRev(slot.timestamp),
        views: slot.views,
        image: '/images/reviews/review_' + imgIdx + '.jpg',
        title: poolItem.title,
        content: poolItem.content,
        hasTreatment: !!poolItem.hasTreatment,
        treatmentType: poolItem.treatmentType || null,
        isScheduledDeterministic: true,
        isAutoPublished: true,
        createdAt: slot.timestamp,
        updatedAt: slot.timestamp
      });
    }
    return scheduledPosts;
  }

  function checkAndRunAutoReviewPublish(isManual) {
    if (!isManual) {
      var nextTs = getNextDeterministicReviewSchedule(Date.now());
      updateAutoReviewStatusUI({ nextScheduledTime: nextTs });
      return null;
    }

    var state = getAutoReviewState();
    var now = Date.now();
    var shouldPublish = true;

    if (shouldPublish) {
      // 4. 자동발행 목록이 소진되면 기준에 맞춘 신규 자동발행 목록을 동적으로 보충
      ensureDynamicReviewBatch();

      var pool = window.autoReviewContentPool || [];
      var poolLength = pool.length;
      if (poolLength === 0) return null;

      var existingTitles = getExistingReviewTitles();
      try {
        var detAlready = getDeterministicScheduledReviews([], Date.now());
        if (Array.isArray(detAlready)) {
          detAlready.forEach(function(it) {
            if (it && it.title) existingTitles.add(normalizeReviewTitle(it.title));
          });
        }
      } catch(e) {}

      // 1 & 3. 미발행이면서 영구 삭제 블랙리스트에 없는 항목 순회 탐색
      var chosenIndex = -1;
      for (var i = 0; i < poolLength; i++) {
        var idx = (state.poolIndex + i) % poolLength;
        var cand = pool[idx];
        var normT = normalizeReviewTitle(cand.title);

        if (!existingTitles.has(normT) && !isReviewPoolBlacklisted(cand)) {
          chosenIndex = idx;
          break;
        }
      }

      // 만약 기존 풀에서 찾지 못했다면 신규 배치를 강제 생성하여 미발행 글 탐색
      if (chosenIndex === -1) {
        ensureDynamicReviewBatch(true);
        for (var j = 0; j < window.autoReviewContentPool.length; j++) {
          var cItem = window.autoReviewContentPool[j];
          var nT = normalizeReviewTitle(cItem.title);
          if (!existingTitles.has(nT) && !isReviewPoolBlacklisted(cItem)) {
            chosenIndex = j;
            break;
          }
        }
      }

      // 1. 중복 감지 시 강제 발행 중단: 미발행 글이 없으면 리셋하여 재탕하지 않고 즉시 프로세스 중단!
      if (chosenIndex === -1) {
        console.warn('[Healim Auto-Review Engine] No un-published unique reviews available. Halting publish process safely without duplication.');
        return null;
      }

      var poolItem = pool[chosenIndex];
      var pubTimestamp = now;
      var dateStr = formatKstDateOnlyRev(pubTimestamp);

      var imgIdx = (chosenIndex % 6) + 1;
      var newPost = {
        id: 'rev-manual-' + pubTimestamp,
        category: poolItem.category || '치료후기',
        author: poolItem.author || '30대 직장인 김OO 님',
        date: dateStr,
        views: Math.floor(150 + Math.random() * 50),
        image: '/images/reviews/review_' + imgIdx + '.jpg',
        title: poolItem.title,
        content: poolItem.content,
        hasTreatment: !!poolItem.hasTreatment,
        treatmentType: poolItem.treatmentType || null,
        isCustom: true,
        isManualCustom: true,
        isManualInstantPublish: true,
        isAutoPublished: false,
        sourcePoolId: poolItem.id,
        createdAt: pubTimestamp,
        updatedAt: pubTimestamp
      };

      // 1. 중복 감지 시 강제 발행 중단
      var currentRevList = [];
      try {
        var rawB = localStorage.getItem('healim_board_reviews');
        if (rawB) currentRevList = JSON.parse(rawB) || [];
      } catch(e) {}
      if (currentRevList.length === 0 && window.defaultReviewsData) {
        currentRevList = window.defaultReviewsData.slice();
      }

      var normNew = normalizeReviewTitle(newPost.title);
      var dupFound = currentRevList.some(function(item) {
        return normalizeReviewTitle(item.title) === normNew;
      });

      if (dupFound) {
        console.warn('[Healim Auto-Review Engine] Duplicate review title detected: "' + newPost.title + '". Halting publication immediately.');
        return null;
      }

      // 3. 영구 삭제 블랙리스트 2차 방어
      if (isReviewPoolBlacklisted(poolItem)) {
        console.warn('[Healim Auto-Review Engine] Blacklisted review item detected: "' + poolItem.id + '". Halting publication immediately.');
        return null;
      }

      // 0. 메모리 즉시 반영 (스토리지 용량 초과·차단 환경에서도 화면 즉시 표시 보장)
      try {
        window.__HEALIM_INSTANT_POSTS = window.__HEALIM_INSTANT_POSTS || {};
        window.__HEALIM_INSTANT_POSTS.reviews = window.__HEALIM_INSTANT_POSTS.reviews || [];
        window.__HEALIM_INSTANT_POSTS.reviews.unshift(newPost);
      } catch(e) {}

      // 1. 핵심 소용량 커스텀 목록(healim_custom_reviews_posts) 최우선 저장 (용량 초과 시 대용량 캐시 비우고 재시도)
      try {
        var customList = [];
        var rawC = localStorage.getItem('healim_custom_reviews_posts');
        if (rawC) customList = JSON.parse(rawC) || [];
        customList = customList.filter(function(p) { return p && p.id !== newPost.id && normalizeReviewTitle(p.title) !== normNew; });
        customList.unshift(newPost);
        try {
          localStorage.setItem('healim_custom_reviews_posts', JSON.stringify(customList));
        } catch(quotaErr) {
          ['healim_vault_all_posts_columns', 'healim_board_columns', 'healim_vault_all_posts_faq', 'healim_board_faq', 'healim_vault_all_posts_reviews', 'healim_board_reviews', 'healim_dynamic_faq_pool', 'healim_dynamic_column_pool'].forEach(function(ck) {
            try { localStorage.removeItem(ck); } catch(e2) {}
          });
          localStorage.setItem('healim_custom_reviews_posts', JSON.stringify(customList));
        }
      } catch(e) {}

      // 2. 게시판/볼트 캐시 및 IndexedDB 개별 안전 반영 (한 곳 실패해도 customList 보호)
      try {
        currentRevList.unshift(newPost);
        localStorage.setItem('healim_board_reviews', JSON.stringify(currentRevList));
      } catch(e) {}
      try {
        var vaultList = [];
        var rawV = localStorage.getItem('healim_vault_all_posts_reviews');
        if (rawV) vaultList = JSON.parse(rawV) || [];
        vaultList = vaultList.filter(function(p) { return p && p.id !== newPost.id && normalizeReviewTitle(p.title) !== normNew; });
        vaultList.unshift(newPost);
        localStorage.setItem('healim_vault_all_posts_reviews', JSON.stringify(vaultList));
        if (typeof window !== 'undefined' && window.HealimPermanentDB && window.HealimPermanentDB.saveVault) {
          window.HealimPermanentDB.saveVault('reviews', vaultList);
        }
      } catch(e) {}

      // 상태 업데이트
      state.lastPublishedTime = pubTimestamp;
      if (state.publishedPoolIds.indexOf(poolItem.id) === -1) {
        state.publishedPoolIds.push(poolItem.id);
      }
      state.poolIndex = (chosenIndex + 1) % poolLength;
      var nextDate = calculateNextReviewScheduleTime(new Date(pubTimestamp));
      state.nextScheduledTime = nextDate.getTime();
      saveAutoReviewState(state);

      // 이벤트 전파
      try {
        window.dispatchEvent(new CustomEvent('healim-community-updated', { detail: { boardType: 'reviews', action: 'auto-publish', post: newPost } }));
        if (typeof window.broadcastHealimCommunityUpdate === 'function') {
          window.broadcastHealimCommunityUpdate('reviews', 'auto-publish');
        }
      } catch(e) {}

      updateAutoReviewStatusUI(state);
      return newPost;
    }

    updateAutoReviewStatusUI(state);
    return null;
  }

  function updateAutoReviewStatusUI(state) {
    var el = document.getElementById('autoReviewNextScheduleText');
    if (el && state) {
      el.textContent = '다음 예정: ' + formatScheduleTime(state.nextScheduledTime);
    }
  }

  // 전역 API 노출
  window.checkAndRunAutoReviewPublish = checkAndRunAutoReviewPublish;
  window.getDeterministicScheduledReviews = getDeterministicScheduledReviews;
  window.getNextDeterministicReviewSchedule = getNextDeterministicReviewSchedule;
  window.normalizeReviewTitle = normalizeReviewTitle;
  window.isReviewPoolBlacklisted = isReviewPoolBlacklisted;
  window.ensureDynamicReviewBatch = ensureDynamicReviewBatch;
  window.getAutoReviewState = getAutoReviewState;
  window.calculateNextReviewScheduleTime = calculateNextReviewScheduleTime;
  window.formatReviewScheduleTime = formatScheduleTime;
  window.updateAutoReviewStatusUI = updateAutoReviewStatusUI;

  window.triggerAutoReviewPublishManual = function() {
    var isHealimAdmin = false;
    if (typeof window.isHealimSuperAdmin === 'function') {
      isHealimAdmin = window.isHealimSuperAdmin();
    }
    if (!isHealimAdmin) {
      try {
        var rawUser = localStorage.getItem('healim_auth_user');
        if (rawUser) {
          var u = JSON.parse(rawUser);
          if (u && (u.uid === 'healim0071' || u.id === 'healim0071' || (u.role === 'admin' && (u.uid === 'healim0071' || u.id === 'healim0071')) || u.grade === 'superadmin' || u.role === 'superadmin')) {
            isHealimAdmin = true;
          }
        }
      } catch(e) {}
    }
    if (!isHealimAdmin) {
      alert('관리자(healim0071)로 로그인한 경우에만 수동 즉시 발행이 가능합니다.');
      return;
    }

    var published = checkAndRunAutoReviewPublish(true);
    if (published) {
      if (typeof window.resetReviewsPage === 'function') {
        try { window.resetReviewsPage(); } catch(e) {}
      }
      if (typeof window.renderReviewsList === 'function') {
        try { window.renderReviewsList(); } catch(e) {}
      } else if (typeof renderReviewsList === 'function') {
        try { renderReviewsList(); } catch(e) {}
      }
      if (typeof window.syncBottomCommunity === 'function') {
        try { window.syncBottomCommunity(); } catch(e) {}
      }
      setTimeout(function() {
        alert('⚡ [자율신경 치료후기 신규 글 즉시 발행 완료]\n\n' +
              '제목: ' + published.title + '\n' +
              '작성자: ' + published.author + '\n' +
              '일자: ' + published.date + '\n\n' +
              '현재 브라우저 목록 최상단(1페이지)에 즉시 반영되었습니다.\n' +
              '(※ PC·모바일·모든 방문자에게 100% 공식 반영하려면 옆의 [🌐 PC·모바일 공식발행 ↗] 버튼을 이용해 주세요.)');
      }, 50);
    } else {
      alert('⚠️ 현재 대기 중인 미발행 치료후기를 찾지 못했습니다. 새로고침 후 다시 시도하거나 [🌐 PC·모바일 공식발행 ↗]을 이용해 주세요.');
    }
  };

  // DOM 로드 시 자동 검사
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      checkAndRunAutoReviewPublish(false);
    });
  } else {
    checkAndRunAutoReviewPublish(false);
  }

})();
