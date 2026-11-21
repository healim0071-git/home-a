---
title: "자율신경실조증 임상 치료 칼럼 및 치료사례 | 해아림한의원"
description: "16여 년 임상 노하우를 바탕으로 한방신경정신과 전문의 원장단이 집필한 자율신경실조증 원인, 기전, 동반증상(공황장애·불면증·어지럼증) 및 호전 사례 심층 분석 칼럼입니다."
keywords: ["자율신경실조증 칼럼", "자율신경 치료사례", "자율신경계이상 치료칼럼", "자율신경실조증 한의원", "해아림한의원", "한방신경정신과 칼럼"]
canonical: "https://healim-autonomic.com/columns/"
type: landing
sections:
  - block: markdown
    content:
      title: ""
      text: |

        <div class="mb-8 text-center md:text-left">
        <span class="inline-block px-3 py-1 bg-[#eaf3f4] text-[#1c6e78] font-bold text-xs rounded-full uppercase tracking-wider mb-2">Clinical Columns &amp; Insights</span>
        <h1 class="text-3xl md:text-4xl font-extrabold text-[#0d3a42] leading-tight mb-3">
        자율신경실조증 임상 치료 칼럼
        </h1>
        <p class="text-[#555555] text-base md:text-lg leading-relaxed max-w-none lg:whitespace-nowrap break-keep">
        전국 16개 네트워크 해아림한의원 한방신경정신과 전문의 원장단이 집필한 자율신경실조증 심층 분석 칼럼과 임상 호전 사례를 안내합니다.
        </p>
        </div>

        <!-- 5-Tab Community Navigation Bar -->
        <div class="community-tabs-container">
        <ul class="community-tabs-list" id="communityTabList">
        <li>
        <a href="/faq" class="community-tab-btn " data-tab="faq" style="text-decoration:none;">
        FAQ 자율신경치료 정보
        </a>
        </li>
        <li>
        <a href="/reviews" class="community-tab-btn " data-tab="reviews" style="text-decoration:none;">
        자율신경실조증 치료후기 <span class="lock-tag">🔒 회원전용</span>
        </a>
        </li>
        <li>
        <a href="/youtube" class="community-tab-btn " data-tab="youtube" style="text-decoration:none;">
        자율신경실조증 유튜브
        </a>
        </li>
        <li>
        <a href="/columns" class="community-tab-btn active" data-tab="columns" style="text-decoration:none;">
        자율신경실조증 치료 칼럼
        </a>
        </li>
        <li>
        <a href="https://www.healim.com/5-6" target="_blank" rel="noopener noreferrer" class="community-tab-btn" style="text-decoration: none;">
        한약과 비용고시 ↗
        </a>
        </li>
        </ul>
        </div>

        <!-- ══════════════════════════════════════════════════════════════
        치료 칼럼 게시판 본문
        ══════════════════════════════════════════════════════════════ -->
        <div id="tab-pane-columns" class="tab-pane-content">
        <div id="columns" class="scroll-mt-28"></div>
        <div class="board-control-bar" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 0.75rem;">
        <div id="autoColumnStatusBadge" class="flex items-center gap-2 text-xs text-[#0d3a42] bg-[#f0f7f8] border border-[#badfe3] px-3.5 py-2 rounded-lg" style="display: none;">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span><strong>자율신경 치료칼럼 자동 발행</strong>: 주 4~5회 (오전 08:00~11:00 랜덤)</span>
          <span class="text-[#888888] mx-1">|</span>
          <span id="autoColumnNextScheduleText" class="text-[#1c6e78] font-semibold">다음 예정: 확인 중...</span>
          <button type="button" id="btnTriggerColumnPublish" onclick="triggerAutoColumnPublishManual()" class="ml-1 text-xs px-2.5 py-1 bg-white border border-[#badfe3] rounded hover:bg-[#eaf3f4] text-[#1c6e78] font-bold transition-colors shadow-2xs" title="스케줄 대기 없이 지금 즉시 1편 자동 발행">⚡ 즉시 1편 발행</button>
          <button type="button" id="btnOpenCustomTitleColumnModal" onclick="openCustomTitleColumnModal()" class="ml-1 text-xs px-2.5 py-1 bg-[#1c6e78] text-white rounded hover:bg-[#0d3a42] font-bold transition-colors shadow-2xs" title="제목을 직접 입력하여 맞춤 임상 칼럼 생성 및 발행">✍️ 제목설정발행</button>
          <button type="button" onclick="forceSyncAllCommunity()" class="ml-1 text-xs px-2.5 py-1 bg-[#1c6e78] text-white rounded hover:bg-[#0d3a42] font-bold transition-colors shadow-2xs" title="PC·모바일 기기 간 데이터 불일치 해결 및 최신 SSOT 즉시 동기화">🔄 최신 동기화</button>
        </div>
        <div class="board-actions" style="margin-left: auto;">
        <button type="button" class="btn-write-post" id="btnWriteColumn" onclick="openWriteModal('columns')" style="display: none;">
        <span>✍️ 칼럼 작성</span>
        </button>
        </div>
        </div>

        <!-- Column Table List (Pre-rendered for AEO/SEO/GEO) -->
        <div class="healim-table-container mb-10">
        <table class="healim-table healim-column-table">
        <thead>
        <tr>
        <th class="col-th-num" style="width: 7%; text-align: center;">번호</th>
        <th class="col-th-title">제목</th>
        <th class="col-desktop-only" style="width: 17%; text-align: center;">작성자</th>
        <th class="col-desktop-only" style="width: 13%; text-align: center;">등록일</th>
        <th class="col-desktop-only" style="width: 8%; text-align: center;">조회</th>
        <th class="col-desktop-only" style="width: 130px; text-align: center; display: none;" id="colManageTh">관리</th>
        </tr>
        </thead>
        <tbody id="columnListContainer">
        <tr onclick="openDetailModal('columns', 'col-hub-78-1795048285000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">78</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">7시간 이상 푹 자도 아침에 개운하지 않고 온종일 몽롱한데 이것도 불면증 증상일까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.19</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">300</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-77-1794872558000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">77</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">맥박이 너무 느리게 뛰고 기운이 쑥 빠지면서 어지러운데 부교감신경 문제인가요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.17</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">275</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-76-1794788119000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">76</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">환절기나 봄가을 날씨만 바뀌면 온몸이 쑤시고 불안해지는데 왜 이렇게 계절을 탈까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.16</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">235</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-75-1794619487000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">75</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">심장이 덜컥 내려앉고 꿀렁거려 24시간 홀터를 차던 40대 신경성 부정맥 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.14</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">258</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-74-1794527482000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">74</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">실내 불빛이나 스마트폰 화면만 봐도 눈이 시리고 부셔서 쳐다볼 수가 없는데 왜 이럴까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.13</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">253</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-73-1794442113000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">73</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">심장 혈관 조영술은 정상이라는데 왜 가슴이 쥐어짜듯 아프고 숨이 찰까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.12</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">305</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-72-1794273548000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">72</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">밥 먹고 1시간만 지나면 식은땀이 나고 손발이 떨리며 어지러운데 당뇨인가요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.10</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">236</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-71-1794180401000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">71</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">아침에 일어날 때마다 턱관절이 뻐근하고 치아가 부서질 듯 이를 가는데 스트레스 때문인가요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.09</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">202</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-70-1794098057000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">70</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">비뇨기과 검사는 정상인데 화장실을 10분마다 찾던 40대 신경성 빈뇨 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.08</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">211</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-69-1793927035000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">69</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">감기나 코로나 앓고 난 뒤 음식 냄새를 전혀 못 맡고 쇠 맛이 나는데 왜 안 돌아올까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.06</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">329</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-68-1793836109000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">68</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">식사는 평소대로 잘하는데 세 달 만에 살이 7kg이나 빠지고 기운이 없는데 왜 이럴까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.05</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">275</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-67-1793751402000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">67</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">주말 내내 자고 쉬어도 물에 젖은 솜처럼 온몸이 무겁고 가라앉는 진짜 이유는?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.04</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">317</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-66-1793582834000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">66</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">긴장하면 배가 부글거리고 설사하며 공황이 오던 30대 장신경계 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.02</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">253</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-65-1793489990000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">65</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">술 마신 날이면 새벽에 심장이 터질 듯 뛰어 잠에서 깨는데 왜 그럴까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.11.01</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">284</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-64-1793405059000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">64</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">생리 전이나 갱년기만 되면 왜 감정 통제가 안 되고 가슴이 심하게 뛸까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.31</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">316</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-63-1793236356000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">63</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">비 오기 전날마다 머리가 지끈거리고 온몸이 무겁던 50대 기상병 신경계 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.29</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">237</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-62-1793145263000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">62</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">신경계가 망가진 것처럼 몸 여기저기 아픈데 회복하면 정말 예전 일상으로 돌아갈 수 있나요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.28</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">312</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-61-1793060388000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">61</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">커피 한 잔만 마셔도 심장이 쿵쾅거리고 손이 덜덜 떨리는데 체질이 변한 걸까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.27</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">293</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-60-1792892111000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">60</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">인공눈물을 넣어도 눈이 뻑뻑하고 형광등 불빛이 칼날처럼 부신데 왜 이럴까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.25</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">329</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-59-1792797759000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">59</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">숨을 깊게 들이마시기 힘들고 가슴이 답답해 한숨만 쉬게 되는데 폐에 이상이 있나요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.24</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">274</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-58-1792716087000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">58</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">스트레스만 받으면 목에 가래 낀 듯 답답하던 30대 매핵기 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.23</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">194</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-57-1792544775000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">57</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">머리를 끈으로 조이듯 띵하고 무거운 두통, 진통제를 매일 먹어도 왜 안 나을까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.21</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">267</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-56-1792452832000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">56</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">손발은 얼음장처럼 찬데 얼굴로만 열이 확 오르고 식은땀이 나는 이유가 뭔가요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.20</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">321</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-55-1792369724000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">55</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">불안하고 가슴 답답해서 안정제를 먹는데 왜 약효가 떨어지면 더 불안해질까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.19</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">260</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-54-1792199649000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">54</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">앉았다 일어설 때마다 눈앞이 핑 돌고 캄캄해지는데, 빈혈약 먹어도 왜 그대로일까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.17</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">192</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-53-1792107931000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">53</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">얼굴은 화끈거리고 발끝은 얼음장처럼 시리던 50대 상열하한 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.16</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">286</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-52-1792023138000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">52</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">밥만 먹으면 명치가 꽉 막히고 체하는데, 위내시경은 왜 깨끗하다고 할까요?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.15</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">192</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-51-1791936000000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">51</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">신경안정제를 수년간 복용해도 가슴 두근거림과 저림이 남았던 40대 약물 감약한 케이스</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.14</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">193</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-50-1791849600000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">50</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">일어설 때마다 핑 돌고 눈앞이 캄캄해지던 20대 기립성 저혈압·어지럼증 증상</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.13</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">301</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-49-1791763200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">49</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">얼굴은 화끈거리고 발끝은 얼음장처럼 시리던 50대 상열하한 자율신경실조증 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.12</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">220</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-48-1791763200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">48</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">위내시경은 깨끗한데 식사 후 명치가 꽉 막히고 체하던 40대 신경성 위장장애 케이스</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.12</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">190</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-47-1791763200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">47</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">응급실 심전도는 정상인데 심장이 쿵쾅거려 쓰러질 뻔했던 30대 직장인</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.12</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">266</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-46-1791763200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">46</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">환절기나 봄가을만 되면 온몸이 아프고 불안해져요: 일교차와 기온 변화에 무너지는 자율신경 회복법</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.12</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">322</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-45-1791763200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">45</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">눈이 뻑뻑하고 침침하며 빛 번짐이 너무 심해요: 인공눈물로 해결 안 되는 눈 피로와 자율신경 시각 과민</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.12</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">225</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-44-1791590400000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">44</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">피곤해 죽겠는데 밤마다 잠이 안 오고 새벽에 번쩍 눈이 떠져요: 불면증과 야간 교감신경 흥분 안정법</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.10</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">201</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-43-1791417600000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">43</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">응급실 심전도는 정상인데 심장이 쿵쾅거려 쓰러질 뻔했던 30대 직장인 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.09</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">219</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-42-1791331200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">42</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">위내시경은 깨끗한데 식사 후 명치가 꽉 막히고 체하던 40대 신경성 위장장애 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.08</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">232</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-41-1791244800000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">41</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">일어설 때마다 핑 돌고 눈앞이 캄캄해지던 20대 기립성 저혈압·어지럼증 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.07</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">180</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-40-1791158400000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">40</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">신경안정제를 수년간 복용해도 가슴 두근거림과 저림이 남았던 40대 약물 감약 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.06</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">273</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-39-1791072000000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">39</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">피곤한데도 새벽 3시면 심장이 뛰어 잠에서 깨던 50대 야간 교감신경 흥분 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.05</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">277</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-38-1790985600000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">38</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">도수치료를 받아도 목과 어깨가 돌처럼 굳고 뒤통수가 찌릿하던 30대 신경성 경추통 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.04</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">200</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-37-1790899200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">37</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">이비인후과 검사는 정상인데 귀가 먹먹하고 삐 소리가 나던 40대 신경성 이명 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.03</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">242</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-36-1790812800000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">36</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">가슴에 공기가 안 차고 하품만 나오던 20대 만성 과호흡 및 호흡곤란 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.02</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">275</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-35-1790726400000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">35</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">인공눈물로도 해결 안 되고 형광등 불빛이 칼날처럼 부시던 40대 자율신경성 안구 증상 사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.10.01</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">238</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-34-1790640000000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">34</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">방금 들은 말도 깜빡하고 머리에 안개가 낀 듯 멍하던 30대 브레인포그 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.30</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">195</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-33-1790553600000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">33</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">커피 한 잔만 마셔도 심장이 쿵쾅거리고 손이 덜덜 떨려요: 카페인을 분해 못 하는 자율신경 과민의 이유</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.29</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">224</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-32-1790467200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">32</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">자율신경실조증 한방 치료, 회복 기간은 얼마나 걸리나요? 단계별 치료 과정과 재발 방지 생활 관리</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.28</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">250</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-31-1790380800000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">31</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">비 오기 전날마다 머리가 지끈거리고 온몸이 무겁던 50대 기상병 자율신경 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.27</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">296</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-30-1790294400000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">30</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">생리 전과 갱년기마다 감정 롤러코스터와 두근거림이 심하던 40대 호르몬성 자율신경 실조 사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.26</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">254</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-29-1790208000000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">29</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">술 마신 날이면 새벽에 심장이 터질 듯 뛰어 잠에서 깨던 40대 직장인 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.25</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">236</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-28-1790121600000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">28</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">긴장하면 배가 부글거리고 설사하며 공황이 오던 30대 과민대장증후군 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.24</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">295</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-27-1790035200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">27</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">주말 내내 쉬어도 손가락 하나 까딱하기 힘들던 40대 번아웃 및 미주신경 동결 사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.23</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">210</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-26-1789948800000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">26</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">밥을 잘 먹는데도 3달 새 7kg이 빠져 불안해하던 50대 자율신경 대사 이상 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.22</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">259</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-25-1789862400000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">25</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">코로나 후유증으로 냄새를 전혀 못 맡고 쇠 맛이 나던 30대 후각 이상 및 자율신경 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.21</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">208</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-p51-24-1789776000000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">24</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">비뇨기과 검사는 정상인데 화장실을 10분마다 찾던 40대 신경성 빈뇨 및 골반통 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.20</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">225</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-23-1788884200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">23</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">자고 일어나면 턱이 뻐근하고 치아가 닳도록 이를 갈던 30대 직장인 턱관절 장애 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.09</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2066</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-22-1788884100000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">22</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">비뇨기과 검사는 정상인데 소변이 자주 마렵고 아랫배가 뻐근하던 40대 신경성 빈뇨 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.09</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2024</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-21-1788883500000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">21</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">코로나 완치 후에도 냄새를 못 맡고 역한 냄새가 나던 30대 후각 이상 및 자율신경 실조 사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.08</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1982</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-20-1788882000000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">20</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">밥을 잘 먹는데도 몇 달 새 7kg이 빠져 불안해하던 50대 자율신경 대사 이상 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.06</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1940</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-19-1788880000000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">19</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">주말 내내 누워 있어도 손가락 하나 까딱하기 힘들던 40대 극심한 무기력증 및 미주신경 동결 사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.04</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1898</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-18-1788834200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">18</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">소화가 안 될 때마다 가슴이 조여오고 우울감이 치솟던 30대 신경성 위장장애 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.31</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1856</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-17-1788824200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">17</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">술 마신 날이면 새벽 3시에 심장이 터질 듯 뛰어 잠에서 깨던 40대 야간 교감신경 흥분 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.30</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1814</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-16-1788814200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">16</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">생리 전과 배란기마다 심장이 두근거리고 감정 기복이 심하던 20대 호르몬성 자율신경 실조 사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.28</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1772</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-15-1788804200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">15</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">비 오기 전날마다 머리가 지끈거리고 심장이 쿵쾅대던 50대 기상병 자율신경 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.27</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1730</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-14-1788794200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">14</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">안정 회복까지 얼마나 걸릴까? 진료실에서 설명해 드리는 자율신경실조증 3단계 회복 로드맵과 재발율을 낮추는 건강한 몸</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.25</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1688</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-13-1788784200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">13</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">커피 반 잔에도 심장이 덜컥 내려앉고 손이 떨리는 카페인 불내증, 간 대사보다 자율신경 역치를 살펴야 합니다</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.24</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1646</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-12-1788774200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">12</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">하루 종일 머리가 멍하고 기억력이 떨어져 업무가 힘들던 30대 브레인포그 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.22</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1604</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-11-1788764200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">11</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">인공눈물을 넣어도 눈이 시리고 형광등이 너무 부시던 40대 안구 자율신경 과각성 사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.21</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1562</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-10-1788754200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">10</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">가슴에 공기가 안 차고 한숨만 쉬어지던 20대 취업준비생 과호흡 증후군 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.19</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1520</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-9-1788744200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">9</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">조금만 긴장해도 온몸에 식은땀이 비 오듯 쏟아지던 30대 다한증 및 자율신경 실조 사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.18</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1478</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-8-1788734200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">8</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">이비인후과 검사는 정상인데 귀가 먹먹하고 삐 소리가 나던 50대 신경성 이명 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.16</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1436</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-7-1788724200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">7</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">도수치료를 받아도 목과 어깨가 돌처럼 굳고 두통에 시달리던 40대 신경성 경추통 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.15</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1394</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-6-1788714200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">6</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">자도 개운하지가 않아요 이런 증상도 불면증 증상일 수도 있을까요</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.13</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1352</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-5-1788704200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">5</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">신경안정제를 몇 년간 먹어도 가슴 답답함과 불안이 가시지 않던 50대 약물 감약 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.12</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1310</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-4-1788694200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">4</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">앉았다 일어설 때마다 핑 돌고 눈앞이 캄캄해지던 20대 기립성 빈맥증후군 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.10</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1268</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-3-1788684200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">3</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">얼굴로는 열이 치솟고 손발은 얼음장처럼 차갑던 50대 상열하한 자율신경 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.09</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1226</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-2-1788674200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">2</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">부교감신경 항진증이 뭔가요 과도할때 나타나는 증상 사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.07</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1184</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-auto-1-1788664200000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">1</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">응급실을 세 번이나 가도 심장 검사는 정상이었던 30대 가슴 두근거림 및 공황 증상 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.08.06</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1142</td>
        </tr>
        </tbody>
        </table>
        </div>
        <div class="healim-pagination-wrapper mb-10" id="columnsPaginationContainer"></div>
        </div>

        <!-- ══════════════════════════════════════════════════════════════
        해아림 도서 및 하단 배너
        ══════════════════════════════════════════════════════════════ -->
        <div class="healim-book-section mt-12">
        <div class="max-w-xs mx-auto mb-5">
        <img src="/images/book_panic_disorder.jpg" alt="해아림한의원 네트워크 원장단 저서 - 걱정마 공황장애" class="rounded-xl shadow-lg mx-auto" style="max-height: 280px; object-fit: contain;" loading="lazy" decoding="async">
        </div>
        <p class="healim-book-label">해아림한의원 네트워크 원장단 저서</p>
        <h3 class="healim-book-title">불안장애·자율신경실조증·공황장애 극복지침서</h3>
        <p class="text-sm text-[#555555] max-w-md mx-auto mb-4 leading-relaxed">
        원인 모를 신체화 증상과 예기불안, 공황 발작을 이겨내고 온전한 일상을 되찾기 위한 실전 치유 가이드
        </p>
        <div class="text-center">
        <div class="healim-book-badge">걱정마 공황장애</div>
        </div>
        </div>

        <div class="text-center my-10">
        <a href="#branches" class="btn-healim" style="padding: 0.85rem 2.25rem; font-size: 1.05rem;">가까운 16개 지점 찾기 &gt;</a>
        </div>

        <!-- ══════════════════════════════════════════════════════════════
        UNIVERSAL WRITE MODAL (healim-tic 1:1 Spec)
        ══════════════════════════════════════════════════════════════ -->
        <div class="healim-modal-backdrop" id="writeModalBackdrop">
        <div class="healim-modal-dialog healim-write-dialog">
        <!-- Top Bar: Left < (Back), Center Dynamic Title, Right 작성 Submit Button -->
        <div class="healim-write-header">
        <button type="button" class="healim-write-back-btn" onclick="closeWriteModal()" title="뒤로가기">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
        </button>
        <h3 class="healim-write-title" id="writeModalTitle">FAQ</h3>
        <button type="submit" form="writePostForm" class="healim-write-submit-btn">작성</button>
        </div>

        <form id="writePostForm" onsubmit="handlePostSubmit(event)" class="healim-write-form">
        <input type="hidden" id="postBoardType" value="faq" />
        <input type="hidden" id="postEditId" value="" />

        <!-- Category Pills Row (Hidden for all boards) -->
        <div id="categoryFormGroup" class="healim-write-cat-row" style="display: none;">
        <span class="cat-label">분류:</span>
        <div id="categoryPillsWrapper" class="cat-pills-wrapper">
        <!-- Dynamically populated pills -->
        </div>
        <input type="hidden" id="postCategory" value="" />
        </div>

        <!-- Row 1: Split 2 columns: 작성자 이름 | 비밀번호 -->
        <div class="healim-write-row-split">
        <div class="healim-write-col">
        <input type="text" id="postAuthor" value="해아림한의원" placeholder="해아림한의원" required />
        </div>
        <div class="healim-write-col">
        <input type="password" id="postPassword" placeholder="비밀번호" oninput="checkAdminPassword(this.value)" />
        </div>
        </div>

        <!-- Row 2: Full-width 제목 -->
        <div class="healim-write-row-title">
        <input type="text" id="postTitle" placeholder="제목" required />
        </div>

        <!-- Youtube Video URL (Only for Youtube board) -->
        <div id="youtubeUrlGroup" class="healim-write-youtube-group" style="display: none;">
        <label for="postYoutubeUrl">유튜브 영상 URL 또는 영상 ID</label>
        <input type="text" id="postYoutubeUrl" class="modal-input" placeholder="예: https://www.youtube.com/watch?v=51rIQ1T5dIU" />
        </div>

        <!-- Row 3: Left [대표 이미지 설정] & Chip | Right [🔒] Secret Post Toggle -->
        <div id="imageUploadGroup" class="healim-write-row-meta">
        <div class="healim-write-meta-left">
        <input type="file" id="postImageInput" accept="image/*" style="display: none;" onchange="handleImageSelect(event)" />
        <input type="file" id="postInlineImageInput" accept="image/*" multiple style="display: none;" onchange="handleInlineImageSelect(event)" />
        <button type="button" class="btn-set-featured-img" onclick="document.getElementById('postImageInput').click()" title="대표 이미지 파일 첨부">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <circle cx="8.5" cy="8.5" r="1.5"></circle>
        <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
        <span>대표 이미지 설정</span>
        </button>
        <div id="selectedImageChip" class="selected-img-chip" style="display: none;">
        <span id="selectedImageName">선택된 사진 없음</span>
        <button type="button" id="btnRemoveImage" onclick="removeSelectedImage()" title="삭제">&times;</button>
        </div>
        </div>
        <div id="secretFormGroup" class="healim-write-meta-right">
        <input type="checkbox" id="postIsSecret" style="display: none;" onchange="updateSecretLockState()" />
        <button type="button" id="btnToggleSecret" onclick="toggleSecretPost()" title="비밀글 설정 (클릭하여 켜기/끄기)">
        <svg id="secretLockIcon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
        </button>
        </div>
        </div>

        <!-- Attached Representative Image Preview Container -->
        <div id="imagePreviewContainer" style="display: none; padding: 10px 20px; background: #f8fafb; border-bottom: 1px solid #edf2f4;">
        <div class="healim-preview-card">
        <img id="imagePreview" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="대표 이미지 미리보기" decoding="async" />
        <button type="button" class="btn-remove-preview" onclick="removeSelectedImage()" title="사진 제거">&times;</button>
        <span class="preview-badge">대표 이미지</span>
        </div>
        </div>

        <!-- Row 4: healim-tic Rich Text Editor Icon Toolbar -->
        <div class="healim-toolbar-row">
        <button type="button" class="healim-tool-btn" title="본문 사진 첨부 (커서 위치에 삽입)" onmousedown="event.preventDefault()" onclick="triggerInlineImageUpload()">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="영상 링크" onmousedown="event.preventDefault()" onclick="insertEditorFormat('video')">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="링크 삽입" onmousedown="event.preventDefault()" onclick="insertEditorFormat('link')">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="자료/문서 서식" onmousedown="event.preventDefault()" onclick="insertEditorFormat('doc')">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        </button>
        <span class="healim-tool-sep">|</span>
        <button type="button" class="healim-tool-btn" title="글자 크기 / 제목" onmousedown="event.preventDefault()" onclick="insertEditorFormat('heading')">
        <span style="display:inline-flex;align-items:center;gap:1px;font-size:13px;font-weight:700;font-family:sans-serif;">T<span style="font-size:10px;">T</span><svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="margin-left:1px;"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
        </button>
        <button type="button" class="healim-tool-btn" title="굵게 (Bold)" onmousedown="event.preventDefault()" onclick="insertEditorFormat('bold')">
        <strong style="font-size: 13.5px; font-weight: 800;">B</strong>
        </button>
        <button type="button" class="healim-tool-btn" title="기울임 (Italic)" onmousedown="event.preventDefault()" onclick="insertEditorFormat('italic')">
        <em style="font-size: 13.5px; font-family: serif; font-weight: bold;">I</em>
        </button>
        <button type="button" class="healim-tool-btn" title="밑줄 (Underline)" onmousedown="event.preventDefault()" onclick="insertEditorFormat('underline')">
        <u style="font-size: 13.5px; font-weight: 600;">U</u>
        </button>
        <button type="button" class="healim-tool-btn" title="취소선 (Strike)" onmousedown="event.preventDefault()" onclick="insertEditorFormat('strike')">
        <s style="font-size: 13.5px; font-weight: 600;">S</s>
        </button>
        <button type="button" class="healim-tool-btn" title="가운데 정렬" onmousedown="event.preventDefault()" onclick="insertEditorFormat('align')">
        <span style="display:inline-flex;align-items:center;gap:1px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="21" y1="6" x2="3" y2="6"/><line x1="17" y1="12" x2="7" y2="12"/><line x1="19" y1="18" x2="5" y2="18"/></svg><svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="margin-left:1px;"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
        </button>
        <button type="button" class="healim-tool-btn" title="글자색" onmousedown="event.preventDefault()" onclick="insertEditorFormat('color')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="서식 지우기" onmousedown="event.preventDefault()" onclick="insertEditorFormat('clear')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2l4 4"/><path d="M14.5 5.5l4 4"/><path d="M2.5 17.5l9.5-9.5 4 4-9.5 9.5H2.5v-4z"/></svg>
        </button>
        <span class="healim-tool-sep">|</span>
        <button type="button" class="healim-tool-btn" title="인용구" onmousedown="event.preventDefault()" onclick="insertEditorFormat('quote')">
        <span style="font-size: 15px; font-weight: bold; line-height: 1;">❝</span>
        </button>
        <button type="button" class="healim-tool-btn" title="구분선" onmousedown="event.preventDefault()" onclick="insertEditorFormat('hr')">
        <span style="font-size: 14px; font-weight: bold; line-height: 1;">―</span>
        </button>
        <button type="button" class="healim-tool-btn" title="글머리 기호 목록" onmousedown="event.preventDefault()" onclick="insertEditorFormat('ul')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="9" y1="6" x2="20" y2="6"/><line x1="9" y1="12" x2="20" y2="12"/><line x1="9" y1="18" x2="20" y2="18"/><circle cx="4" cy="6" r="2" fill="currentColor"/><circle cx="4" cy="12" r="2" fill="currentColor"/><circle cx="4" cy="18" r="2" fill="currentColor"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="번호 목록" onmousedown="event.preventDefault()" onclick="insertEditorFormat('ol')">
        <span style="display:inline-flex;align-items:center;gap:1px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg><svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="margin-left:1px;"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
        </button>
        </div>

        <!-- Row 5: Content Area with Rich Visual WYSIWYG Editor -->
        <div class="healim-write-row-content">
        <div id="postContentEditor" class="healim-content-editor" contenteditable="true" data-placeholder="내용을 입력해주세요. (사진 아이콘 클릭 또는 사진 복사 붙여넣기(Ctrl+V)로 본문에 사진을 넣을 수 있습니다)"></div>
        <textarea id="postContent" style="display: none !important;" tabindex="-1" aria-hidden="true" disabled></textarea>
        </div>

        <!-- Admin-only Custom Date & Views Override (healim0071 / Super Admin) -->
        <div id="adminCustomOptionsGroup" class="healim-admin-override-box" style="display: none;">
        <div class="override-title">
        <span>👑 최고관리자 권한: 작성일자 및 조회수 임의 지정</span>
        </div>
        <div class="override-inputs">
        <div>
        <label for="postCustomDate">작성일자 지정 (선택)</label>
        <input type="text" id="postCustomDate" class="modal-input" placeholder="예: 2026.08.15 (미입력시 오늘)" />
        </div>
        <div>
        <label for="postCustomViews">초기 조회수 설정 (선택)</label>
        <input type="number" id="postCustomViews" class="modal-input" placeholder="예: 1250 (미입력시 1)" />
        </div>
        </div>
        </div>
        </form>
        </div>
        </div>

        <!-- ══════════════════════════════════════════════════════════════
        UNIVERSAL DETAIL VIEW MODAL
        ══════════════════════════════════════════════════════════════ -->
        <div class="healim-modal-backdrop" id="customColumnModalBackdrop" style="z-index: 100050;">
        <div class="healim-modal-dialog" style="max-width: 740px; width: 95%; max-height: 92vh; display: flex; flex-direction: column;">
        <!-- Header -->
        <div class="healim-modal-header" style="padding-bottom: 0.85rem; border-bottom: 1px solid #e2e8ea; display: flex; align-items: center; justify-content: space-between;">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 text-xs font-bold bg-[#1c6e78] text-white rounded">치료칼럼</span>
            <h3 class="text-base font-bold text-[#0d3a42] m-0">✍️ 제목설정 맞춤 치료칼럼 즉시발행</h3>
          </div>
          <button type="button" class="btn-modal-close text-xl text-gray-500 hover:text-gray-800 cursor-pointer p-1" onclick="closeCustomTitleColumnModal()">&times;</button>
        </div>

        <!-- Body (Scrollable) -->
        <div style="overflow-y: auto; padding: 1rem 0; flex: 1;">
          <div class="p-3 bg-[#f0f7f8] border border-[#badfe3] rounded-lg text-xs text-[#0d3a42] leading-relaxed mb-4">
            💡 <strong>발행 안내</strong>: 발행하고자 하는 칼럼의 제목(환자 호소 증상, 연령, 질환 등)을 입력하고 바로 아래의 <strong>[제목작성 즉시발행]</strong> 버튼을 누르면, 세팅된 임상 기준(정부 통계치, 1:1 환자 맞춤 한약 처방, 자율신경 기전, 필수 3대 링크 등)에 맞춘 고품질 본문이 자동 생성됩니다. 생성된 본문은 직접 수정이 가능하며, 하단의 <strong>[확인 (포스팅)]</strong>을 누르면 치료칼럼에 즉시 발행됩니다.
          </div>

          <!-- 1. 제목 입력창 -->
          <div class="mb-3">
            <label for="customColTitleInput" class="block text-xs font-bold text-[#0d3a42] mb-1.5 flex items-center justify-between">
              <span>칼럼 제목 <span class="text-rose-500">*</span></span>
              <span class="text-[11px] text-gray-500 font-normal">예: 신경만 쓰면 명치가 꽉 막히는 40대 자율신경실조증 치료사례</span>
            </label>
            <input type="text" id="customColTitleInput" class="w-full px-3.5 py-2.5 text-sm border border-[#badfe3] rounded-lg focus:outline-none focus:border-[#1c6e78] focus:ring-1 focus:ring-[#1c6e78] bg-white font-semibold text-[#222222]" placeholder="발행할 칼럼의 제목을 구체적으로 입력하세요..." />
          </div>

          <!-- 2. 바로 아래 붙어있는 '제목작성 즉시발행' 버튼 -->
          <div class="mb-4">
            <button type="button" id="btnGenerateCustomColContent" onclick="generateCustomColumnContentByTitle()" class="w-full py-2.5 px-4 bg-gradient-to-r from-[#1c6e78] to-[#0d3a42] hover:from-[#0d3a42] hover:to-[#1c6e78] text-white text-sm font-bold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer">
              <span>⚡ 제목작성 즉시발행 (제목 맞춤형 본문 자동 생성)</span>
            </button>
          </div>

          <!-- 3. 핵심 요약 (선택) -->
          <div class="mb-3">
            <label for="customColSummaryInput" class="block text-xs font-bold text-[#0d3a42] mb-1">핵심 요약 (목록 노출용)</label>
            <input type="text" id="customColSummaryInput" class="w-full px-3 py-2 text-xs border border-[#badfe3] rounded-lg focus:outline-none focus:border-[#1c6e78] bg-white text-[#444444]" placeholder="본문 생성 시 자동 추출되며 필요시 직접 수정할 수 있습니다." />
          </div>

          <!-- 4. 본문 내용 에디터 (수정 가능한 상태) -->
          <div class="mb-3">
            <label for="customColContentInput" class="block text-xs font-bold text-[#0d3a42] mb-1 flex items-center justify-between">
              <span>칼럼 본문 내용 (자유롭게 검토 및 수정 가능) <span class="text-rose-500">*</span></span>
              <span id="customColCharCount" class="text-[11px] text-gray-500 font-normal">0자</span>
            </label>
            <textarea id="customColContentInput" rows="13" class="w-full px-3.5 py-2.5 text-xs border border-[#badfe3] rounded-lg focus:outline-none focus:border-[#1c6e78] bg-[#fbfdfd] leading-relaxed text-[#333333] font-sans" oninput="var cc = document.getElementById('customColCharCount'); if (cc) cc.textContent = this.value.length + '자';" placeholder="상단에 제목을 입력한 후 [제목작성 즉시발행] 버튼을 누르면 이곳에 맞춤 칼럼 본문이 자동 생성되어 수정 가능한 상태로 표시됩니다..."></textarea>
          </div>

          <input type="hidden" id="customColImageInput" value="/images/columns/column_1_palpitation.svg" />
        </div>

        <!-- Footer: 아래에 있는 확인 버튼 -->
        <div class="modal-footer pt-3 border-t border-[#edf2f4] flex items-center justify-between">
          <span class="text-xs text-gray-500">작성자: <strong>해아림한의원</strong> | 카테고리: <strong>칼럼</strong></span>
          <div class="flex items-center gap-2">
            <button type="button" onclick="closeCustomTitleColumnModal()" class="px-4 py-2 text-xs font-medium text-[#666666] bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer">취소</button>
            <button type="button" id="btnConfirmPublishCustomColumn" onclick="publishCustomColumnPost()" class="px-5 py-2 text-xs font-bold text-white bg-[#0d3a42] hover:bg-[#1c6e78] rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer">
              <span>✅ 확인 (치료칼럼에 즉시 포스팅)</span>
            </button>
          </div>
        </div>
        </div>
        </div>

        <div class="healim-modal-backdrop" id="detailModalBackdrop">
        <div class="healim-modal-dialog">
        <div class="healim-modal-header">
        <div class="flex items-center gap-2">
        <span class="post-badge" id="detailModalCategory">분류</span>
        <h3 class="healim-modal-title" id="detailModalTitle" style="margin: 0; font-size: 1.15rem;">제목</h3>
        </div>
        <button type="button" class="btn-modal-close" onclick="closeDetailModal()">&times;</button>
        </div>
        <div class="flex items-center justify-between text-xs text-[#888888] pb-3 border-b border-[#edf2f4] mb-4">
        <div>
        작성자: <strong class="text-[#0d3a42]" id="detailModalAuthor">원장단</strong>
        <span class="mx-2">|</span>
        등록일: <span id="detailModalDate">2026.09.06</span>
        </div>
        <div>
        조회수: <span id="detailModalViews">1</span>
        </div>
        </div>
        <div id="detailModalYoutubeArea" class="mb-4" style="display: none;"></div>
        <div id="detailModalImageArea" class="mb-4" style="display: none;">
        <img id="detailModalImage" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="첨부 사진" class="w-full max-h-[380px] object-contain rounded-xl border border-[#badfe3] bg-[#f8fafb]" onerror="this.onerror=null; this.parentElement.style.display='none';" decoding="async" />
        </div>
        <div id="detailModalContent" class="text-sm text-[#333333] leading-relaxed py-2 min-h-[120px]">
        내용이 여기에 표시됩니다.
        </div>
        <div class="modal-footer" style="display: flex; justify-content: space-between; align-items: center;">
        <div class="flex items-center gap-2">
        <button type="button" id="btnDetailModalEdit" style="display:none; background:#1c6e78; color:white; padding:8px 14px; border-radius:6px; font-size:12px; font-weight:600; border:none; cursor:pointer;" onclick="handleEditCurrentPost()">✏️ 수정</button>
        <button type="button" id="btnDetailModalDelete" style="display:none; background:#dc2626; color:white; padding:8px 14px; border-radius:6px; font-size:12px; font-weight:600; border:none; cursor:pointer;" onclick="handleDeleteCurrentPost()">🗑️ 최고관리자 권한 삭제</button>
        </div>
        <div>
        <button type="button" class="btn-modal-cancel" onclick="closeDetailModal()">닫기</button>
        </div>
        </div>
        </div>
        </div>

        <!-- ══════════════════════════════════════════════════════════════
        COMMUNITY ENGINES & REAL-TIME SYNCHRONIZATION
        ══════════════════════════════════════════════════════════════ -->
        <script src="/js/auto_faq_engine.js?v=20261121_opt" defer></script>
        <script src="/js/auto_column_engine.js?v=20261121_opt" defer></script>
        <script src="/js/auto_review_engine.js?v=20261121_opt" defer></script>
        <script src="/js/healim_cloud_db.js?v=20261121_opt" defer></script>
        <script src="/js/healim_community_engine.js?v=20261121_opt" defer></script>
---
