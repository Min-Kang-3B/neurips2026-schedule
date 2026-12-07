/* NeurIPS 2026 bilingual schedule app (vanilla JS, works over file://) */
(function () {
  'use strict';

  var SCHED = window.NIPS_SCHEDULE;
  var DETAILS = window.NIPS_DETAILS || {};
  window.NIPS_PAPERS = window.NIPS_PAPERS || {};

  // ---------------- i18n ----------------
  var I18N = {
    ko: {
      search_ph: '일정·논문 검색 (제목, 저자, 세션…)',
      all: '전체', oral: '오럴', poster: '포스터', invited: '초청·특별', tutorial: '튜토리얼', workshop: '워크숍·대회',
      expo: '엑스포', social: '소셜·어피니티', ops: '운영·휴식',
      papers_n: '편의 발표', ends: '종료', room: '장소', time: '시간', speaker: '연사',
      organizers: '주최', abstract: '소개', speakers: '연사 소개', links: '링크',
      talks: '발표 목록', posters: '포스터 목록', accepted: '수록 논문', filter_papers: '이 세션에서 논문 검색…',
      shown: '표시', of: '/', results_events: '일정', results_papers: '논문',
      no_results: '검색 결과가 없습니다', no_events: '해당하는 일정이 없습니다',
      load_all: '전체 논문({n}편)에서도 검색하기 — 최초 1회 로딩',
      loading: '불러오는 중…', show_original: '영어 원문 보기', hide_original: '원문 닫기',
      orig_label: '원문(EN)', in_session: '세션', view_original_title: '원제',
      ins_poster: '포스터', ins_reviews: 'OpenReview 리뷰', ins_rating: '점수', ins_avg: '평균', ins_conf: '확신도',
      ins_quality: '품질', ins_clarity: '명료성', ins_significance: '중요성', ins_originality: '독창성',
      ins_pros: '강점', ins_cons: '약점', ins_debate: '쟁점', ins_problem: '문제', ins_method: '방법', ins_code: '코드',
      ins_auto: '포스터에서 AI로 자동 추출 — 수치는 원본 포스터로 확인하세요.', ins_auto_rev: '공개 리뷰를 AI로 요약했습니다.', ins_full_reviews: '리뷰 전문 (OpenReview)',
      install_app: '앱 설치', offline_save: '⬇ 오프라인 저장 (전체 데이터)', offline_saving: '저장 중… ',
      offline_done: '오프라인 저장 완료 ✓', offline_desc: '설치 후 저장하면 인터넷 없이도 전체 일정·논문을 볼 수 있습니다.',
      wish: '위시', route: '동선', wish_empty: '카드나 논문을 길게 누르면 위시리스트에 추가됩니다',
      wish_hint: '길게 눌러 위시리스트에 추가/제거', pinned_papers: '핀한 논문', floor: '층',
      program: '프로그램', invited_speakers: '초청 연사', schedule_note: '워크숍 자체 사이트 기준 · 변경될 수 있음',
      program_time: '시간', program_session: '세션', program_speaker: '발표자',
      footer: '데이터 출처: neurips.cc (2026 가상 사이트) · 모든 시간은 각 개최지 현지 시각 기준 · 비공식 사이트입니다.',
      search_hint_papers: '논문 제목도 함께 검색됩니다',
      local_time: '현지 시각', oral_pending: 'NeurIPS가 아직 오럴 세션별 논문 배정을 공개하지 않았습니다. 이 개최지의 오럴 논문 전체를 표시합니다.',
      poster_at: '포스터', all_locs: '전체 개최지',
      view_schedule: '📅 일정', view_search: '🔍 논문 검색',
      view_insights: '📊 인사이트',
      view_brief: '📋 브리프',
      nt_title: '📝 내 메모', nt_ph: '여기 적은 메모는 자동 저장되고 기기 간에 동기화됩니다.',
      nt_saved: '✓ 저장됨', nt_del: '메모 지우기', nt_add: '📝 메모', nt_notes: '메모',
      nt_pinned: '메모를 적으면 위시리스트에도 담깁니다.', nt_only: '📝 메모만 보기',
      b_hint: '내일 일정을 미리 보는 페이지입니다. 인쇄 버튼으로 PDF로 저장할 수 있습니다.',
      b_today: '오늘', b_tomorrow: '내일', b_none: '이 개최지에는 일정이 없습니다',
      b_sessions: '내 일정', b_papers: '핀한 논문', b_first: '첫 일정', b_last: '마지막 종료',
      b_conflict: '시간이 겹칩니다', b_gap: '여유 {d}', b_move: '이동',
      b_print: '🖨 인쇄 · PDF 저장', b_copy: '📋 텍스트 복사', b_copied: '✓ 복사했습니다',
      b_key: '놓치기 쉬운 주요 일정', b_key_note: '이 날의 구두 발표·초청 강연·포스터 세션 중 아직 핀하지 않은 것입니다.',
      b_nowish: '이 날 핀한 일정이 아직 없습니다', b_nowish_hint: '일정 탭에서 카드나 논문을 길게 눌러 추가하세요.',
      b_map: '🗺 지도', b_plan: '내 동선', b_untimed: '시간 미정',
      view_map: '🗺 지도', team_lbl: '팀 코드 (녹화 링크)', team_ph: '팀 코드 붙여넣기', team_on: '✓ 팀 녹화 링크 사용 중', team_bad: '코드가 맞지 않습니다', replay: '다시보기', replay_drive: '드라이브에서 다시보기', replay_folder: '드라이브 녹화 폴더 열기', replay_drive_note: '공유받은 사람만 열 수 있습니다.', replay_open: 'neurips.cc에서 다시보기', replay_note: '공식 페이지로 이동합니다. NeurIPS 등록 계정으로 로그인해야 하고, 녹화가 올라오기까지 시간이 걸리거나 녹화가 없는 세션도 있습니다.',
      m_title: '행사장 지도 (ICC Sydney)', m_desc: '건물 세 동이 2층(L2) 연결통로로 이어집니다. 전체 3D에서 층을 고르고, 평면도에서 방을 누르면 그 방의 일정이 나옵니다.',
      m_3d: '전체 3D', m_tap3d: '층을 누르면 그 층 평면도가 열립니다. 왼쪽이 남쪽(TikTok·Central), 오른쪽이 북쪽(Convention·Cockle Bay)입니다.', m_fac: '이 층의 편의시설',
      m_legend: '⇅ 에스컬레이터·계단 · L 리프트 · WC 화장실 · ⭐ 위시리스트 · 빨간 테두리 = 진행 중 · 옅은 칸 = 로비·통로 · 회색 = 비공개 구역. 왼쪽이 남쪽, 오른쪽이 북쪽입니다.', m_l_plans: 'ICC 공식 평면도', m_all: '전체', m_l_this: '이 층 공식 평면도(원본) 열기',
      m_places: '장소별 일정', m_route: '⭐ 내 동선', m_pick: '평면도에서 방을 누르세요.', m_now: '지금 진행 중', m_none: '이 날 이 장소에는 일정이 없습니다.',
      m_route_empty: '이 날 위시리스트가 비어 있습니다. 일정이나 논문을 길게 눌러 추가하세요.', m_move: '이동', m_same: '같은 장소',
      m_conc: '↔ L2 연결통로 (Pedestrian Concourse): 세 건물 사이는 이 층으로 이동', m_only: '지도는 시드니 행사장만 지원합니다.',
      m_note: 'ICC Sydney 공식 층별 평면도를 보고 단순하게 다시 그린 약도입니다. 방 크기·위치와 에스컬레이터 위치는 대략적이고, 포스터 보드의 홀 안 위치는 현장 안내를 확인하세요. 편의시설은 NeurIPS 현장 안내 기준입니다.',
      m_l_pdf: 'ICC 공식 층별 지도 (PDF)', m_l_360: 'ICC 360° 둘러보기', m_l_nips: 'NeurIPS 현장 안내',
      m_open: '🗺 지도에서 보기', m_route_btn: '🗺 동선 지도', m_ev: '개', m_posters: '포스터', m_unknown: '장소 미확인',
      i_title: '리뷰·포스터 인사이트', i_desc: '본회의 논문 {n}편의 공개 OpenReview 점수(1–6)와 포스터 {m}편의 AI 요약을 모았습니다.',
      i_note: '점수는 최종(리버틀 후) 리뷰 기준입니다. 같은 기관의 다른 표기는 따로 셉니다. 데이터셋은 포스터 AI 요약에서 추출해 누락·오류가 있을 수 있습니다.',
      i_dist: '점수 분포', i_kinds: '발표 형식별 점수', i_sub: '세부 점수(1–4)', i_areas: '분야별', i_contro: '의견이 갈린 논문',
      i_contro_d: '리뷰어 점수 편차가 가장 큰 논문', i_top: '최고 점수 논문', i_under: '점수는 낮지만 오럴·스포트라이트',
      i_under_d: '평균 점수가 낮은데도 상위 발표로 뽑힌 논문', i_inst: '기관별 (15편 이상)', i_ds: '포스터에 많이 나온 데이터셋·벤치마크',
      i_papers: '편', i_mean: '평균', i_med: '중앙값', i_hi: '오럴+스포트', i_conf: '확신도', i_std: '평균 편차',
      i_rev: '리버틀 후 점수를 고친 리뷰가 있는 논문 {n}편({p}%)', i_more: '더 보기', i_loading: '불러오는 중…',
      k_oral: '🎓 오럴', k_spot: '✨ 스포트라이트', k_poster: '포스터',
      sub_quality: '품질', sub_clarity: '명확성', sub_significance: '중요도', sub_originality: '독창성',
      s_title: '논문 검색', s_desc: '본회의·워크숍 논문 {n}편을 제목·저자·기관으로, 또는 의미로 찾습니다.',
      s_ph: '주제, 제목, 저자, 기관을 입력하거나 초록을 붙여넣으세요', s_go: '검색',
      s_mode_kw: '키워드', s_mode_sem: '🧠 의미 검색',
      s_sem_note: '의미 검색은 영어 문장에서 가장 정확합니다. 모델(약 33MB)은 최초 1회만 내려받고, 입력한 내용은 어디에도 전송되지 않습니다.',
      s_ko_note: '한글 질의는 키워드 검색(번역 제목 포함)이 더 정확합니다.',
      s_loading_model: '검색 모델 불러오는 중…', s_loading_index: '검색 색인 불러오는 중…',
      s_all: '전체', s_main: '본회의', s_ws: '워크숍', s_tag_only: '🎓 오럴·스포트라이트만',
      s_results: '{n}건', s_top_inst: '이 결과에 가장 많은 기관', s_more: '더 보기', s_examples: '예시',
      s_match: '유사도', s_results_sem: '의미가 가장 가까운 {n}편', s_none: '결과가 없습니다', s_clear_inst: '기관 필터 해제', s_sem_fail: '의미 검색 모델을 불러오지 못해 키워드 검색으로 전환했습니다.',
      tz_local: '현지', now_btn: '⏱ 지금 시각으로', tag_all: '전체',
      view_week: '🗓 타임테이블', wk_title: '⭐ 위시리스트 타임테이블',
      wk_desc: '핀한 일정과 논문을 요일별로 한눈에 봅니다. 일정 탭에서 카드나 논문을 길게 눌러 추가하세요.',
      wk_empty: '아직 이 개최지에 핀한 일정이 없습니다', wk_untimed: '시간 미정', wk_go: '📅 일정에서 고르기',
      wk_papers: '논문 {n}편', wk_dows: ['일', '월', '화', '수', '목', '금', '토'],
      sync_btn: '🔗 AI 연결·동기화', sync_title: 'ChatGPT·Claude 연결 + 기기 간 동기화',
      sync_desc: '동기화 코드를 만들면 위시리스트가 서버에 저장되어 다른 기기와 맞춰지고, 아래 MCP 주소를 ChatGPT나 Claude에 연결해 대화로 논문을 찾고 위시리스트를 관리할 수 있습니다.',
      sync_new: '새 동기화 코드 만들기', sync_have: '다른 기기의 코드가 있나요?', sync_code_ph: '동기화 코드 붙여넣기', sync_link: '연결',
      sync_code: '동기화 코드', sync_mcp: 'MCP 서버 주소', sync_copy: '복사', sync_copied: '복사됨 ✓',
      sync_how: 'ChatGPT: 설정 → 앱·커넥터 → 고급에서 개발자 모드 켜기 → 커넥터 만들기에 이 주소 입력(인증 없음). Claude: 설정 → 커넥터 → 사용자 지정 커넥터 추가에 이 주소 입력.',
      sync_secret: '이 코드와 주소를 아는 사람은 위시리스트를 보고 고칠 수 있으니 공유하지 마세요.',
      sync_last: '마지막 동기화', sync_never: '아직 안 됨', sync_unlink: '이 기기에서 연결 해제', sync_err: '동기화 실패 — 다음에 다시 시도합니다', sync_retry: '다시 시도', sync_offline: '인터넷 연결 없음 · 이 기기 변경은 저장돼 있음', sync_bad: '코드 형식이 올바르지 않습니다',
      locs_btn: '⚙ 개최지', locs_title: '표시할 개최지', locs_note: '켜 둔 개최지만 일정·검색·타임테이블에 나옵니다.', locs_always: '항상 표시'
    },
    en: {
      search_ph: 'Search events & papers (title, author, session…)',
      all: 'All', oral: 'Orals', poster: 'Posters', invited: 'Invited', tutorial: 'Tutorials', workshop: 'Workshops · Comps',
      expo: 'Expo', social: 'Social · Affinity', ops: 'Logistics',
      papers_n: ' papers', ends: 'ends', room: 'Room', time: 'Time', speaker: 'Speaker',
      organizers: 'Organizers', abstract: 'Abstract', speakers: 'Speakers', links: 'Links',
      talks: 'Talks', posters: 'Posters', accepted: 'Accepted Papers', filter_papers: 'Filter papers in this session…',
      shown: 'shown', of: ' of ', results_events: 'Events', results_papers: 'Papers',
      no_results: 'No results found', no_events: 'No matching events',
      load_all: 'Also search all {n} papers — one-time load',
      loading: 'Loading…', show_original: 'Show English original', hide_original: 'Hide original',
      orig_label: 'Original (EN)', in_session: 'Session', view_original_title: 'Original title',
      ins_poster: 'Poster', ins_reviews: 'OpenReview reviews', ins_rating: 'Ratings', ins_avg: 'avg', ins_conf: 'Confidence',
      ins_quality: 'Quality', ins_clarity: 'Clarity', ins_significance: 'Significance', ins_originality: 'Originality',
      ins_pros: 'Strengths', ins_cons: 'Weaknesses', ins_debate: 'Debate', ins_problem: 'Problem', ins_method: 'Method', ins_code: 'Code',
      ins_auto: 'Auto-extracted from the poster by AI — check numbers on the poster.', ins_auto_rev: 'AI summary of the public reviews.', ins_full_reviews: 'Full reviews (OpenReview)',
      install_app: 'Install app', offline_save: '⬇ Save for offline (all data)', offline_saving: 'Saving… ',
      offline_done: 'Saved for offline ✓', offline_desc: 'Install and save to browse the full schedule and papers without internet.',
      wish: 'Wishlist', route: 'Route', wish_empty: 'Long-press any card or paper to add it to your wishlist',
      wish_hint: 'Long-press to add/remove from wishlist', pinned_papers: 'Pinned papers', floor: 'floor',
      program: 'Program', invited_speakers: 'Invited Speakers', schedule_note: 'From the workshop’s own site · subject to change',
      program_time: 'Time', program_session: 'Session', program_speaker: 'Speaker',
      footer: 'Data source: neurips.cc (2026 virtual site) · All times are local to each venue · Unofficial site.',
      search_hint_papers: 'Paper titles are searched too',
      local_time: 'local time', oral_pending: 'NeurIPS has not yet published which orals go in which oral session. Showing every oral at this venue.',
      poster_at: 'Poster', all_locs: 'All venues',
      view_schedule: '📅 Schedule', view_search: '🔍 Paper search',
      view_insights: '📊 Insights',
      view_brief: '📋 Brief',
      nt_title: '📝 My note', nt_ph: 'Saves itself as you type, and syncs across your devices.',
      nt_saved: '✓ Saved', nt_del: 'Clear note', nt_add: '📝 Note', nt_notes: 'Notes',
      nt_pinned: 'Writing a note also pins the item to your wishlist.', nt_only: '📝 With notes',
      b_hint: 'A one-page look at tomorrow before it starts. Use Print to save it as a PDF.',
      b_today: 'Today', b_tomorrow: 'Tomorrow', b_none: 'No days at this venue',
      b_sessions: 'My events', b_papers: 'Pinned papers', b_first: 'Starts', b_last: 'Ends',
      b_conflict: 'These overlap', b_gap: '{d} free', b_move: 'Walk',
      b_print: '🖨 Print · save PDF', b_copy: '📋 Copy as text', b_copied: '✓ Copied',
      b_key: 'Worth a look', b_key_note: 'Orals, invited talks and poster sessions on this day that you have not pinned.',
      b_nowish: 'Nothing pinned for this day yet', b_nowish_hint: 'Long-press any card or paper in Schedule to add it.',
      b_map: '🗺 Map', b_plan: 'My route', b_untimed: 'No time set',
      view_map: '🗺 Map', team_lbl: 'Team code (recordings)', team_ph: 'Paste team code', team_on: '✓ Team recording links on', team_bad: 'That code did not work', replay: 'Replay', replay_drive: 'Watch the replay on Drive', replay_folder: 'Open the Drive recordings folder', replay_drive_note: 'Only people the folder is shared with can open it.', replay_open: 'Watch the replay on neurips.cc', replay_note: 'Opens the official page. You need to sign in with your NeurIPS registration; a recording can take a while to appear and some sessions have none.',
      m_title: 'Venue map (ICC Sydney)', m_desc: 'Three buildings joined by the Level 2 concourse. Pick a level in the 3D view, then tap a room on the plan to see what is on there.',
      m_3d: 'Whole 3D', m_tap3d: 'Tap a level to open its floor plan. Left is south (TikTok, Central); right is north (Convention, Cockle Bay).', m_fac: 'Facilities on this level',
      m_legend: '⇅ escalators/stairs · L lift · WC toilets · ⭐ wishlist · red outline = on now · pale = foyers/corridors · grey = not public. South on the left, north on the right.', m_l_plans: 'Official ICC floor plans', m_all: 'All', m_l_this: 'Open the official plan for this level',
      m_places: 'By place', m_route: '⭐ My route', m_pick: 'Tap a room on the plan.', m_now: 'On now', m_none: 'Nothing scheduled here on this day.',
      m_route_empty: 'Your wishlist is empty for this day. Long-press a session or paper to add it.', m_move: 'Move', m_same: 'same place',
      m_conc: '↔ Level 2 Pedestrian Concourse: walk between the buildings on this level', m_only: 'The map covers the Sydney venue only.',
      m_note: 'Simplified plans redrawn from the official ICC Sydney level plans. Room sizes, positions and escalators are approximate; check on-site signs for poster board positions. Facilities are from the NeurIPS on-site page.',
      m_l_pdf: 'Official ICC level map (PDF)', m_l_360: 'ICC 360° tour', m_l_nips: 'NeurIPS on-site info',
      m_open: '🗺 Show on map', m_route_btn: '🗺 Route map', m_ev: '', m_posters: 'Posters', m_unknown: 'place unknown',
      i_title: 'Review & poster insights', i_desc: 'Public OpenReview scores (1–6) for {n} main-track papers and AI summaries of {m} posters.',
      i_note: 'Scores are final (post-rebuttal) reviews. Institution name variants are counted separately. Datasets come from AI poster summaries and may be incomplete.',
      i_dist: 'Score distribution', i_kinds: 'By presentation type', i_sub: 'Sub-scores (1–4)', i_areas: 'By area', i_contro: 'Most controversial',
      i_contro_d: 'Largest spread between reviewer scores', i_top: 'Top-rated papers', i_under: 'Low scores, still oral/spotlight',
      i_under_d: 'Lowest average scores among orals and spotlights', i_inst: 'By institution (15+ papers)', i_ds: 'Datasets & benchmarks on posters',
      i_papers: 'papers', i_mean: 'mean', i_med: 'median', i_hi: 'oral+spot', i_conf: 'confidence', i_std: 'avg spread',
      i_rev: '{n} papers ({p}%) have a review whose score was revised after rebuttal', i_more: 'Show more', i_loading: 'Loading…',
      k_oral: '🎓 Oral', k_spot: '✨ Spotlight', k_poster: 'Poster',
      sub_quality: 'quality', sub_clarity: 'clarity', sub_significance: 'significance', sub_originality: 'originality',
      s_title: 'Paper search', s_desc: 'Find any of the {n} main-track and workshop papers by title, author, institution — or by meaning.',
      s_ph: 'Type a topic, title, author or institution — or paste an abstract', s_go: 'Search',
      s_mode_kw: 'Keyword', s_mode_sem: '🧠 Semantic',
      s_sem_note: 'Semantic search works best with English text. The model (~33 MB) downloads once; nothing you type leaves your browser.',
      s_ko_note: 'For Korean queries, keyword search (includes translated titles) is more accurate.',
      s_loading_model: 'Loading search model…', s_loading_index: 'Loading search index…',
      s_all: 'All', s_main: 'Main track', s_ws: 'Workshops', s_tag_only: '🎓 Orals & spotlights only',
      s_results: '{n} results', s_top_inst: 'Most frequent institutions in these results', s_more: 'Show more', s_examples: 'Try',
      s_match: 'match', s_results_sem: '{n} closest papers by meaning', s_none: 'No results', s_clear_inst: 'Clear institution filter', s_sem_fail: 'Could not load the semantic model — switched to keyword search.',
      tz_local: 'Local', now_btn: '⏱ Jump to now', tag_all: 'All',
      view_week: '🗓 Timetable', wk_title: '⭐ Wishlist timetable',
      wk_desc: 'Your pinned events and papers, laid out by day. Long-press any card or paper in Schedule to add it.',
      wk_empty: 'Nothing pinned at this venue yet', wk_untimed: 'No time set', wk_go: '📅 Pick from Schedule',
      wk_papers: '{n} papers', wk_dows: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      sync_btn: '🔗 AI & sync', sync_title: 'Connect ChatGPT / Claude + sync devices',
      sync_desc: 'Create a sync code to keep your wishlist on the server across devices, and connect the MCP address below to ChatGPT or Claude to search papers and manage your wishlist by chat.',
      sync_new: 'Create a sync code', sync_have: 'Have a code from another device?', sync_code_ph: 'Paste sync code', sync_link: 'Link',
      sync_code: 'Sync code', sync_mcp: 'MCP server URL', sync_copy: 'Copy', sync_copied: 'Copied ✓',
      sync_how: 'ChatGPT: Settings → Apps & Connectors → Advanced → Developer mode → Create connector with this URL (no auth). Claude: Settings → Connectors → Add custom connector with this URL.',
      sync_secret: 'Anyone with this code or URL can read and edit your wishlist — keep it private.',
      sync_last: 'Last synced', sync_never: 'not yet', sync_unlink: 'Unlink this device', sync_err: 'Sync failed — will retry', sync_retry: 'Retry', sync_offline: 'offline · changes on this device are kept', sync_bad: 'That code doesn’t look right',
      locs_btn: '⚙ Venues', locs_title: 'Venues to show', locs_note: 'Only enabled venues appear in Schedule, Search and Timetable.', locs_always: 'always on'
    }
  };

  var TYPE_GROUP = {
    'oral-session': 'oral', 'poster-session': 'poster', 'creative-ai': 'poster',
    'invited-talk': 'invited', 'test-of-time': 'invited', 'town-hall': 'invited', 'remarks': 'invited', 'award': 'invited',
    'tutorial': 'tutorial',
    'workshop': 'workshop', 'competition': 'workshop', 'reproducibility-track': 'workshop',
    'expo-talk-panel': 'expo', 'expo-demonstration': 'expo', 'expo-workshop': 'expo',
    'social': 'social', 'reception': 'social', 'affinity-event': 'social', 'talk': 'social',
    'break': 'ops', 'registration-desk': 'ops'
  };
  var GROUP_COLOR = {
    oral: 'var(--c-oral)', poster: 'var(--c-poster)', invited: 'var(--c-invited)', tutorial: 'var(--c-tutorial)',
    workshop: 'var(--c-workshop)', expo: 'var(--c-expo)', social: 'var(--c-social)', ops: 'var(--c-ops)'
  };
  var CHIP_ORDER = ['all', 'wish', 'oral', 'poster', 'invited', 'tutorial', 'workshop', 'expo', 'social', 'ops'];
  var LOCS = {};
  (SCHED.locs || []).forEach(function (l) { LOCS[l.id] = l; });
  // satellite venues stay hidden until switched on in the venue menu (main venue always on)
  var MAIN_LOC = 'sydney';
  var locsOn = {};
  try { locsOn = JSON.parse(localStorage.getItem('nips_locs_on')) || {}; } catch (e) { /* default */ }
  function locOn(id) { return id === MAIN_LOC || !!locsOn[id]; }
  function enabledLocs() { return (SCHED.locs || []).filter(function (l) { return locOn(l.id); }); }
  function setLocOn(id, on) {
    if (on) locsOn[id] = 1; else delete locsOn[id];
    localStorage.setItem('nips_locs_on', JSON.stringify(locsOn));
    if (!locOn(state.loc)) { setLoc(MAIN_LOC); return; }
    render();
  }
  function locDays(locId) { return SCHED.days.filter(function (d) { return d.loc === locId; }); }
  function papersRef(e) { return e.papersRef || e.id; }

  // ---------------- wishlist store ----------------
  var wish = { events: {}, papers: {}, notes: {} };
  try { wish = JSON.parse(localStorage.getItem('nips_wish')) || wish; } catch (e) { /* fresh */ }
  wish.events = wish.events || {};
  wish.papers = wish.papers || {};
  wish.notes = wish.notes || {};
  function saveWish() { localStorage.setItem('nips_wish', JSON.stringify(wish)); schedulePush(); }

  // ---------------- notes (ride along with the wishlist, so they sync the same way) ----------------
  var NOTE_MAX = 2000;
  function getNote(kind, id) { return (wish.notes || {})[kind + id] || ''; }
  function setNote(kind, id, txt) {
    txt = (txt || '').replace(/\s+$/, '').slice(0, NOTE_MAX);
    var k = kind + id;
    if (txt === ((wish.notes || {})[k] || '')) return false;
    if (txt) wish.notes[k] = txt; else delete wish.notes[k];
    saveWish();
    return true;
  }
  function noteCount() { return Object.keys(wish.notes || {}).length; }

  // ---------------- wishlist sync (MCP server's /api/wish/<code>) ----------------
  // the server copy wins on pull; local edits are pushed right away (dirty flag survives offline)
  var SYNC_API = localStorage.getItem('nips_sync_api') || 'https://neurips2026-mcp.neurips2026-mcp.workers.dev';
  if (/REPLACE/.test(SYNC_API)) SYNC_API = '';
  // Public mirror (ark1st.github.io): no server-side sync — the wishlist stays in this browser only.
  if (/(^|\.)ark1st\.github\.io$/.test(location.hostname)) SYNC_API = '';
  var CODE_RE = /^[a-z0-9]{20,40}$/;
  var sync = { code: localStorage.getItem('nips_sync_code') || '', last: +localStorage.getItem('nips_sync_last') || 0, err: false, fails: 0, why: '' };
  // one bad request on flaky venue Wi-Fi should not flag an error: retry with back-off, report only after 3 misses in a row
  function syncFailed(why) {
    sync.fails++; sync.why = why || '';
    if (sync.fails >= 3) sync.err = true;
    if (sync.fails <= 5) setTimeout(function () { (localStorage.getItem('nips_sync_dirty') ? pushWish : pullWish)(); }, 4000 * sync.fails);
    if (sync.err && !document.querySelector('.overlay') && document.querySelector('.syncbox')) render();
  }
  var pushTimer = null;
  function wishDoc() { return JSON.stringify({ events: wish.events, papers: wish.papers, notes: wish.notes }); }
  function syncUrl() { return SYNC_API + '/api/wish/' + sync.code; }
  function markSynced() { var was = sync.err; sync.last = Date.now(); sync.err = false; sync.fails = 0; sync.why = ''; localStorage.setItem('nips_sync_last', String(sync.last)); if (was && !document.querySelector('.overlay')) render(); }
  function schedulePush() {
    if (!SYNC_API || !sync.code) return;
    localStorage.setItem('nips_sync_dirty', '1');
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushWish, 400);
  }
  function pushWish() {
    return fetch(syncUrl(), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: wishDoc() })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); localStorage.removeItem('nips_sync_dirty'); markSynced(); })
      .catch(function (e) { syncFailed(navigator.onLine === false ? 'offline' : String(e && e.message || e)); });
  }
  function pullWish() {
    if (!SYNC_API || !sync.code) return Promise.resolve();
    if (localStorage.getItem('nips_sync_dirty')) return pushWish();
    return fetch(syncUrl(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        markSynced();
        var next = { events: d.events || {}, papers: d.papers || {}, notes: d.notes || {} };
        if (JSON.stringify(next) === wishDoc()) return;
        wish = next;
        localStorage.setItem('nips_wish', wishDoc());
        if (!document.querySelector('.overlay')) render();
      })
      .catch(function (e) { syncFailed(navigator.onLine === false ? 'offline' : String(e && e.message || e)); });
  }
  function linkSync(code) {
    sync.code = code; localStorage.setItem('nips_sync_code', code);
    return fetch(syncUrl(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
      .then(function (d) {
        // first link on this device: union of server and local copies
        Object.keys(d.events || {}).forEach(function (k) { wish.events[k] = d.events[k]; });
        Object.keys(d.papers || {}).forEach(function (k) { if (!wish.papers[k]) wish.papers[k] = d.papers[k]; });
        Object.keys(d.notes || {}).forEach(function (k) {
          if (!wish.notes[k]) wish.notes[k] = d.notes[k];
          else if (wish.notes[k] !== d.notes[k]) wish.notes[k] = wish.notes[k] + '\n— — —\n' + d.notes[k];   // keep both sides on first link
        });
        localStorage.setItem('nips_wish', wishDoc());
        return pushWish();
      });
  }
  function newSyncCode() {
    var a = new Uint8Array(24), abc = 'abcdefghijkmnpqrstuvwxyz23456789', out = '';
    crypto.getRandomValues(a);
    for (var i = 0; i < a.length; i++) out += abc[a[i] % abc.length];
    return out;
  }
  function wishCount() { return Object.keys(wish.events).length + Object.keys(wish.papers).length; }
  function toggleEventPin(e) {
    if (wish.events[e.id]) delete wish.events[e.id];
    else wish.events[e.id] = 1;
    saveWish();
  }
  function togglePaperPin(p, sid) {
    if (wish.papers[p.id]) delete wish.papers[p.id];
    else wish.papers[p.id] = { s: sid || null, en: p.en, ko: p.ko, pos: p.pos, time: p.time };
    saveWish();
  }

  // long-press to pin (mouse hold works too); suppresses the following click
  function longPress(el, fn) {
    var timer = null, fired = false;
    function start(ev) {
      if (ev.type === 'mousedown' && ev.button !== 0) return;
      fired = false;
      el.classList.add('pressing');
      timer = setTimeout(function () {
        fired = true;
        el._lpFired = true;
        el.classList.remove('pressing');
        fn();
      }, 480);
    }
    function cancel() { clearTimeout(timer); timer = null; el.classList.remove('pressing'); }
    el.addEventListener('touchstart', start, { passive: true });
    el.addEventListener('mousedown', start);
    ['touchend', 'touchmove', 'touchcancel', 'mouseup', 'mouseleave'].forEach(function (t) {
      el.addEventListener(t, cancel);
    });
    el.addEventListener('contextmenu', function (ev) { if (fired || timer) ev.preventDefault(); });
  }

  // ---------------- venue model: ICC Sydney (three buildings joined by the Level 2 concourse) ----------------
  var VENUE = {
    blds: {
      T: { ko: 'TikTok 엔터테인먼트 센터 · 남쪽', en: 'TikTok Entertainment Centre · south', short: 'TikTok' },
      E: { ko: '전시장 (Exhibition Centre)', en: 'Exhibition Centre', short: 'Exhibition' },
      C: { ko: '컨벤션 센터 (Convention) · 북쪽', en: 'Convention Centre · north', short: 'Convention' }
    },
    levels: ['6', '5', '4', '3', '2', '1', 'G'],
    zones: {
      T6: 'Doors 11–16', T4: 'Doors 5–10 · Function Room 2', T3: 'Function Room 1', T2: 'Doors 1–4', TG: 'Theatre Entry',
      E5: 'Meeting Rooms E5.1–E5.10', E4: 'Halls 5–7 · Event Deck', E3: 'Meeting Rooms E3.1–E3.10', E2: 'Concourse · Service Desk', E1: 'Halls 1–4 (Posters)',
      C5: 'Grand Ballroom', C4: 'C4.1–C4.11', C3: 'C3.1–C3.6 · Cockle Bay', C2: 'Pyrmont Theatre · Parkside · Darling Harbour Theatre · C2.1–C2.6', CG: 'Main Entrance · Service Desk'
    },
    order: ['T', 'E', 'C'],   // south (Central / Chinatown) -> north (Cockle Bay), the way ICC Sydney's floor plans are drawn
    // on-site facilities from neurips.cc "Sydney At The Conference" (checked 2026-12-06)
    fac: {
      CG: [['🪪', '메인 등록 데스크·분실물 (Ceremonial Entrance 옆)', 'Main registration & lost-and-found (by the Ceremonial Entrance)'], ['🧳', '짐 보관 (등록 데스크 오른쪽)', 'Luggage check (right of registration)'],
           ['🩹', '응급 처치 (카페 옆 복도)', 'First aid (corridor next to the café)'], ['🤫', '조용한 방 (ICC 상설)', 'Quiet room (ICC permanent)']],
      C2: [['☕', '쉬는 시간 간식·커피 (Parkside 앞)', 'Break catering (Parkside pre-function)'], ['🚻', '성중립 화장실 (The Gallery 근처)', 'Gender-neutral restroom (near The Gallery)']],
      C4: [['🚻', '성중립 화장실 (C4.1–4.3 근처)', 'Gender-neutral restroom (near C4.1–4.3)']],
      E1: [['☕', '쉬는 시간 간식·커피 (Hall 1·2 뒤쪽)', 'Break catering (rear of Halls 1 & 2)']],
      E2: [['🪪', '보조 등록 데스크 (Desk 2)', 'Satellite registration (Desk 2)'], ['🖼', '인쇄 포스터 수령 (Desk 4)', 'Printed poster pickup (Desk 4)'], ['🚻', '성중립 화장실 (Desk 4 옆)', 'Gender-neutral restroom (by Desk 4)']],
      E3: [['🧳', '짐 보관 (Room 3.7, 로비)', 'Luggage check (Room 3.7, foyer)'], ['🕌', '기도실 (남 E3.2 · 여 E3.3)', 'Prayer rooms (men E3.2 · women E3.3)'], ['🤫', '조용한 방 (E3.4)', 'Quiet room (E3.4)'], ['🚻', '성중립 화장실 (E3.8 근처)', 'Gender-neutral restroom (near E3.8)']],
      E4: [['🏢', '기업 전시 (Hall 5–7)', 'Exhibition / Expo (Halls 5–7)']],
      E5: [['🤫', '조용한 방 (E5.1)', 'Quiet room (E5.1)']],
      T2: [['🚻', '성중립 화장실 (Door 3 근처)', 'Gender-neutral restroom (near Door 3)']]
    }
  };
  // room name (as neurips.cc prints it) -> zone id like "C3"; null for other venues / unknown rooms
  function placeOf(room) {
    if (!room) return null;
    var r = room.toLowerCase().trim(), m;
    if (r.indexOf('tiktok') >= 0) return 'T2';
    if (/^hall\s*[1-4]\b/.test(r)) return 'E1';
    if (/^hall\s*[5-7]\b/.test(r)) return 'E4';
    if ((m = r.match(/^e([35])\.\d/))) return 'E' + m[1];
    if (r.indexOf('exhibition centre level 2') >= 0) return 'E2';
    if (r.indexOf('grand ballroom') === 0) return 'C5';
    if ((m = r.match(/^c([234])(\.\d{1,2}|\d)(?!\d)/))) return 'C' + m[1];
    if (r.indexOf('cockle bay') >= 0) return 'C3';
    if (/pyrmont|parkside|darling harbour theatre|the gallery/.test(r)) return 'C2';
    if (r.indexOf('icc main entrance') >= 0) return 'CG';
    return null;
  }
  function zoneLabel(z) { return VENUE.blds[z[0]].short + ' ' + (z[1] === 'G' ? 'G' : 'L' + z[1]); }
  function floorOf(room) { var z = placeOf(room); return z ? zoneLabel(z) : null; }
  // how to get from zone a to zone b (levels + the L2 concourse that links the buildings)
  function moveHint(a, b) {
    if (!a || !b || a === b) return '';
    var ko = state.lang === 'ko', lv = function (z) { return z[1] === 'G' ? 'G' : 'L' + z[1]; };
    if (a[0] === b[0]) return VENUE.blds[a[0]].short + ' ' + lv(a) + ' → ' + lv(b) + (ko ? ' (같은 건물, 층 이동)' : ' (same building)');
    var parts = [VENUE.blds[a[0]].short + ' ' + lv(a)];
    parts.push(ko ? 'L2 연결통로' : 'L2 concourse');
    parts.push(VENUE.blds[b[0]].short + ' ' + lv(b));
    return parts.join(' → ');
  }
  function roomWithFloor(room) {
    var f = floorOf(room);
    return room ? room + (f ? ' · ' + f : '') : '';
  }

  // event id -> {ev, day} index
  var EV_INDEX = {};
  SCHED.days.forEach(function (d) {
    d.events.forEach(function (e) { EV_INDEX[e.id] = { ev: e, day: d }; });
  });

  // ---------------- state ----------------
  var params = new URLSearchParams(location.search);
  var state = {
    lang: params.get('lang') || localStorage.getItem('nips_lang') || 'en',
    loc: params.get('loc') || localStorage.getItem('nips_loc') || 'sydney',
    day: null,
    view: /^(search|week|insights|map|brief)$/.test(params.get('view')) ? params.get('view') : (/^(search|week|insights|map|brief)$/.test(localStorage.getItem('nips_view')) && !params.get('day') && !params.get('open') ? localStorage.getItem('nips_view') : 'schedule'),
    tz: params.get('tz') || localStorage.getItem('nips_tz') || 'local',
    chip: 'all',
    q: '',
    allPapersLoaded: false
  };
  if (['ko', 'en'].indexOf(state.lang) < 0) state.lang = 'ko';
  if (params.get('loc') && LOCS[params.get('loc')] && !locOn(params.get('loc'))) locsOn[params.get('loc')] = 1;   // explicit deep link: show it this visit
  if (!LOCS[state.loc] || !locOn(state.loc)) state.loc = MAIN_LOC;
  if (params.get('day') && !SCHED.days.some(function (d) { return d.day === params.get('day') && d.loc === state.loc; })) params.delete('day');
  state.day = params.get('day') || localStorage.getItem('nips_day_' + state.loc) || '';
  if (!SCHED.days.some(function (d) { return d.day === state.day && d.loc === state.loc; })) state.day = defaultDay();
  if (params.get('q')) state.q = params.get('q');

  function defaultDay() {
    var days = locDays(state.loc);
    var iso = '';
    try {
      iso = new Intl.DateTimeFormat('en-CA', { timeZone: LOCS[state.loc].tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    } catch (e) { /* old browser */ }
    var hit = days.find(function (d) { return d.date === iso; });
    if (hit) return hit.day;
    // before the conference: first main-conference day; otherwise first day
    var main = days.find(function (d) { return d.note && /Main/.test(d.note.en); });
    return (main || days[0] || {}).day;
  }
  function tzAbbr(locId) { return state.tz === 'kst' ? 'KST' : ((LOCS[locId] || {}).abbr || ''); }
  // venue standard offsets during the conference (Dec 2026): AEDT +11, EST -5, CET +1; KST +9
  var UTC_OFF = { sydney: 11, atlanta: -5, paris: 1 };
  function fmtT(hhmm, locId) {
    if (!hhmm || state.tz !== 'kst') return hhmm || '';
    var p = hhmm.split(':'), mins = (+p[0]) * 60 + (+p[1]) + (9 - (UTC_OFF[locId] || 9)) * 60;
    var d = Math.floor(mins / 1440); mins = ((mins % 1440) + 1440) % 1440;
    var out = String(Math.floor(mins / 60)).padStart(2, '0') + ':' + String(mins % 60).padStart(2, '0');
    return out + (d > 0 ? ' (+' + d + ')' : d < 0 ? ' (' + d + ')' : '');
  }
  function fmtRange(e, locId, nextDayMark) {
    if (!e.start) return '';
    return fmtT(e.start, locId) + (e.end ? ' – ' + fmtT(e.end, locId) + (state.tz !== 'kst' && e.endNextDay ? nextDayMark : '') : '');
  }
  function nowInLoc(locId) {
    try {
      var parts = new Intl.DateTimeFormat('en-CA', { timeZone: LOCS[locId].tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
      var g = {}; parts.forEach(function (x) { g[x.type] = x.value; });
      return { date: g.year + '-' + g.month + '-' + g.day, hm: g.hour + ':' + g.minute };
    } catch (e) { return { date: '', hm: '' }; }
  }

  // KaTeX (vendored in assets/katex, loaded on first use)
  var katexReady = null;
  function ensureKatex() {
    if (katexReady) return katexReady;
    katexReady = new Promise(function (res) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'assets/katex/katex.min.css'; document.head.appendChild(l);
      var s1 = document.createElement('script'); s1.src = 'assets/katex/katex.min.js';
      s1.onload = function () {
        var s2 = document.createElement('script'); s2.src = 'assets/katex/auto-render.min.js';
        s2.onload = res; s2.onerror = res; document.head.appendChild(s2);
      };
      s1.onerror = res; document.head.appendChild(s1);
    });
    return katexReady;
  }
  function typeset(el) {
    if (!el || !/\$|\\\(|\\\[/.test(el.textContent)) return;
    ensureKatex().then(function () {
      if (!window.renderMathInElement) return;
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true },
            { left: '$', right: '$', display: false }, { left: '\\(', right: '\\)', display: false }
          ],
          throwOnError: false, strict: 'ignore'
        });
      } catch (e) { /* leave raw text */ }
    });
  }
  function setLoc(l) {
    state.loc = l; localStorage.setItem('nips_loc', l);
    state.day = localStorage.getItem('nips_day_' + l) || '';
    if (!locDays(l).some(function (d) { return d.day === state.day; })) state.day = defaultDay();
    state.q = ''; render(); window.scrollTo(0, 0);
  }
  function t(key) { return I18N[state.lang][key]; }
  function loc(obj) {
    if (!obj) return '';
    return (state.lang === 'ko' && obj.ko) ? obj.ko : (obj.en || obj.ko || '');
  }

  // ---------------- helpers ----------------
  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'class') el.className = attrs[k];
      else if (k === 'html') el.innerHTML = attrs[k];
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), attrs[k]);
      else if (k === 'style') el.style.cssText = attrs[k];
      else el.setAttribute(k, attrs[k]);
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return el;
  }
  function fmtTime(s) { return s || ''; }
  function esc(s) { return (s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // dynamic paper file loader (script injection -> file:// safe)
  var loading = {};
  function loadPapers(sid) {
    return new Promise(function (resolve, reject) {
      if (window.NIPS_PAPERS[sid]) return resolve(window.NIPS_PAPERS[sid]);
      if (loading[sid]) { loading[sid].push(resolve); return; }
      loading[sid] = [resolve];
      var sc = document.createElement('script');
      sc.src = 'data/papers/s' + sid + '.js';
      sc.onload = function () {
        var cbs = loading[sid] || []; delete loading[sid];
        cbs.forEach(function (cb) { cb(window.NIPS_PAPERS[sid] || []); });
      };
      sc.onerror = function () { delete loading[sid]; resolve([]); };
      document.head.appendChild(sc);
    });
  }
  function sessionsWithPapers() {
    var out = [], seen = {};
    SCHED.days.forEach(function (d) {
      if (!locOn(d.loc)) return;
      d.events.forEach(function (e) {
        var ref = papersRef(e);
        if (e.nPapers && !seen[ref]) { seen[ref] = 1; out.push({ day: d, ev: e }); }
      });
    });
    return out;
  }
  function totalPapers() {
    return sessionsWithPapers().reduce(function (a, it) { return a + (it.ev.nPapers || 0); }, 0).toLocaleString();
  }
  function loadAllPapers(progressCb) {
    var list = sessionsWithPapers();
    var done = 0;
    return Promise.all(list.map(function (it) {
      return loadPapers(papersRef(it.ev)).then(function () { done++; if (progressCb) progressCb(done, list.length); });
    })).then(function () { state.allPapersLoaded = true; });
  }

  // ---------------- root render ----------------
  var app = document.getElementById('app');

  function render() {
    document.documentElement.lang = state.lang;
    app.innerHTML = '';
    app.appendChild(renderTopbar());
    app.appendChild(renderViewNav());
    if (state.view === 'search') {
      var sm = h('main', { class: 'timeline search-view', id: 'timeline' });
      app.appendChild(sm);
      renderSearchView(sm);
      app.appendChild(renderFooter());
      return;
    }
    if (state.view === 'map') {
      var mm = h('main', { class: 'timeline search-view', id: 'timeline' });
      app.appendChild(mm);
      renderMapView(mm);
      app.appendChild(renderFooter());
      return;
    }
    if (state.view === 'brief') {
      app.appendChild(renderLocTabs(true));
      var bm = h('main', { class: 'timeline search-view', id: 'timeline' });
      app.appendChild(bm);
      renderBriefView(bm);
      app.appendChild(renderFooter());
      return;
    }
    if (state.view === 'insights') {
      var im = h('main', { class: 'timeline search-view', id: 'timeline' });
      app.appendChild(im);
      renderInsightsView(im);
      app.appendChild(renderFooter());
      return;
    }
    if (state.view === 'week') {
      app.appendChild(renderLocTabs(true));
      var wm = h('main', { class: 'timeline week-view', id: 'timeline' });
      app.appendChild(wm);
      renderWeek(wm);
      app.appendChild(renderFooter());
      return;
    }
    app.appendChild(renderLocTabs());
    app.appendChild(renderDayTabs());
    app.appendChild(renderToolbar());
    var main = h('main', { class: 'timeline', id: 'timeline' });
    app.appendChild(main);
    renderMain();
    app.appendChild(renderFooter());
  }

  function renderTopbar() {
    var themeBtn = h('button', {
      class: 'icon-btn', title: 'Theme',
      onclick: function () {
        var cur = document.documentElement.getAttribute('data-theme');
        var next = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('nips_theme', next);
        themeBtn.textContent = next === 'dark' ? '☀' : '☾';
      }
    }, [document.documentElement.getAttribute('data-theme') === 'dark' ? '☀' : '☾']);

    return h('header', { class: 'topbar' }, [
      h('div', { class: 'topbar-inner' }, [
        h('div', { class: 'brand' }, [
          h('h1', null, ['NeurIPS 2026']),
          h('span', { class: 'venue' }, [loc(LOCS[state.loc].name) + ' · ' + loc(LOCS[state.loc].range) + ' · ' + tzAbbr(state.loc)])
        ]),
        h('div', { class: 'controls' }, [
          h('button', {
            id: 'btn-install', class: 'install-btn', title: t('install_app'),
            style: installEvt ? '' : 'display:none',
            onclick: function () {
              if (!installEvt) return;
              installEvt.prompt();
              installEvt.userChoice.then(function () { installEvt = null; render(); });
            }
          }, ['📲 ' + t('install_app')]),
          h('div', { class: 'seg seg-tz', title: 'Time zone' }, [
            h('button', { class: state.tz !== 'kst' ? 'on' : '', onclick: function () { setTz('local'); } }, [t('tz_local')]),
            h('button', { class: state.tz === 'kst' ? 'on' : '', onclick: function () { setTz('kst'); } }, ['KST'])
          ]),
          h('div', { class: 'seg' }, [
            h('button', { class: state.lang === 'ko' ? 'on' : '', onclick: function () { setLang('ko'); } }, ['한국어']),
            h('button', { class: state.lang === 'en' ? 'on' : '', onclick: function () { setLang('en'); } }, ['EN'])
          ]),
          themeBtn
        ])
      ])
    ]);
  }
  function setLang(l) { state.lang = l; localStorage.setItem('nips_lang', l); render(); }
  function setTz(z) { state.tz = z; localStorage.setItem('nips_tz', z); render(); }
  function setView(v) {
    state.view = v; localStorage.setItem('nips_view', v);
    render(); window.scrollTo(0, 0);
  }
  function renderViewNav() {
    return h('div', { class: 'viewnav-wrap' }, [h('nav', { class: 'viewnav' }, [
      h('button', { class: state.view === 'schedule' ? 'on' : '', onclick: function () { if (state.view !== 'schedule') setView('schedule'); } }, [t('view_schedule')]),
      h('button', { class: state.view === 'brief' ? 'on' : '', onclick: function () { if (state.view !== 'brief') { BRF.day = null; setView('brief'); } } }, [t('view_brief')]),
      h('button', { class: state.view === 'week' ? 'on' : '', onclick: function () { if (state.view !== 'week') setView('week'); } }, [t('view_week')]),
      h('button', { class: state.view === 'search' ? 'on' : '', onclick: function () { if (state.view !== 'search') setView('search'); } }, [t('view_search')]),
      h('button', { class: state.view === 'map' ? 'on' : '', onclick: function () { if (state.view !== 'map') setView('map'); } }, [t('view_map')]),
      h('button', { class: state.view === 'insights' ? 'on' : '', onclick: function () { if (state.view !== 'insights') setView('insights'); } }, [t('view_insights')])
    ])]);
  }

  function renderLocTabs(withWishCount) {
    var counts = withWishCount ? wishByLoc() : null;
    return h('div', { class: 'loctabs-wrap' }, [
      h('nav', { class: 'loctabs' }, enabledLocs().map(function (l) {
        var n = counts ? (counts[l.id] || 0) : 0;
        return h('button', {
          class: 'loctab' + (state.loc === l.id ? ' on' : ''),
          onclick: function () { if (state.loc !== l.id) setLoc(l.id); }
        }, [h('b', null, [loc(l.name), n ? h('em', { class: 'loc-wn' }, ['⭐ ' + n]) : null]), h('span', null, [loc(l.role) + ' · ' + loc(l.range)])]);
      }).concat([renderLocMenu()]))
    ]);
  }
  function renderLocMenu() {
    var wrap = h('div', { class: 'locmenu' });
    var panel = h('div', { class: 'locmenu-panel', hidden: '' }, [
      h('b', null, [t('locs_title')]),
      h('p', null, [t('locs_note')])
    ].concat((SCHED.locs || []).map(function (l) {
      var always = l.id === MAIN_LOC;
      var cb = h('input', { type: 'checkbox' });
      cb.checked = locOn(l.id); cb.disabled = always;
      cb.addEventListener('change', function () { setLocOn(l.id, cb.checked); });
      return h('label', { class: 'locmenu-row' }, [cb, h('span', null, [loc(l.name) + ' · ' + loc(l.range)]),
        always ? h('i', null, [t('locs_always')]) : null]);
    })));
    var btn = h('button', { class: 'locmenu-btn', 'aria-expanded': 'false', onclick: function (ev) {
      ev.stopPropagation();
      var open = panel.hasAttribute('hidden');
      if (open) panel.removeAttribute('hidden'); else panel.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', String(open));
      // lift the venue row above the sticky day bar while the panel is open
      var row = wrap.closest('.loctabs-wrap');
      if (row) row.classList.toggle('menu-open', open);
      if (open) setTimeout(function () {
        document.addEventListener('click', function close(e) {
          if (!wrap.contains(e.target)) {
            panel.setAttribute('hidden', ''); btn.setAttribute('aria-expanded', 'false');
            if (row) row.classList.remove('menu-open');
            document.removeEventListener('click', close);
          }
        });
      });
    } }, [t('locs_btn')]);
    wrap.appendChild(btn); wrap.appendChild(panel);
    return wrap;
  }

  function renderDayTabs() {
    return h('div', { class: 'daytabs-wrap' }, [
      h('nav', { class: 'daytabs' }, locDays(state.loc).map(function (d) {
        return h('button', {
          class: 'daytab' + (state.day === d.day ? ' on' : ''),
          onclick: function () {
            state.day = d.day; localStorage.setItem('nips_day_' + state.loc, String(d.day));
            state.q = ''; render(); window.scrollTo(0, 0);
          }
        }, [h('span', { class: 'dow' }, [loc(d.label)])]);
      }))
    ]);
  }

  function renderToolbar() {
    var input = h('input', {
      type: 'search', placeholder: t('search_ph'), value: state.q,
      oninput: debounce(function (ev) { state.q = ev.target.value.trim(); renderMain(); }, 220)
    });
    var chips = h('div', { class: 'chips' }, CHIP_ORDER.map(function (c) {
      if (c === 'wish') {
        var n = wishCount();
        return h('button', {
          class: 'chip chip-wish' + (state.chip === c ? ' on' : ''),
          onclick: function () { state.chip = c; render(); }
        }, ['⭐ ' + t('wish') + (n ? ' ' + n : '')]);
      }
      var dot = c === 'all' ? null : h('span', { class: 'dot', style: 'background:' + GROUP_COLOR[c] });
      return h('button', {
        class: 'chip' + (state.chip === c ? ' on' : ''),
        onclick: function () { state.chip = c; render(); }
      }, [dot, t(c)]);
    }));
    return h('div', { class: 'toolbar' }, [
      h('div', { class: 'searchbox' }, [h('span', { class: 'mag' }, ['⌕']), input]),
      chips
    ]);
  }

  function debounce(fn, ms) {
    var to; return function () { var a = arguments, self = this; clearTimeout(to); to = setTimeout(function () { fn.apply(self, a); }, ms); };
  }

  // ---------------- main (timeline or search) ----------------
  function renderMain() {
    var main = document.getElementById('timeline');
    main.innerHTML = '';
    if (state.q.length >= 2) renderSearch(main);
    else renderTimeline(main);
  }

  function eventMatchesChip(e) {
    if (state.chip === 'all') return true;
    if (state.chip === 'wish') return !!wish.events[e.id];
    return TYPE_GROUP[e.type] === state.chip;
  }

  function renderTimeline(main) {
    var day = SCHED.days.find(function (d) { return d.day === state.day; });
    if (!day) return;
    if (state.chip === 'wish') return renderWishDay(main, day);
    var note = loc(day.note);
    var now = nowInLoc(day.loc);
    var isToday = now.date === day.date;
    main.appendChild(h('div', { class: 'date-heading' }, [
      loc(day.dateFull) + (note ? ' — ' + note : '') + ' · ' + tzAbbr(day.loc),
      isToday ? h('button', { class: 'now-btn', onclick: function () {
        var target = null;
        main.querySelectorAll('.tgroup').forEach(function (g) { if (g.dataset.start <= now.hm) target = g; });
        (target || main.querySelector('.tgroup')).scrollIntoView({ behavior: 'smooth', block: 'start' });
      } }, [t('now_btn')]) : null
    ]));

    var evs = day.events.filter(eventMatchesChip);
    if (!evs.length) { main.appendChild(h('div', { class: 'empty' }, [t('no_events')])); return; }

    // group by start time
    var groups = {};
    evs.forEach(function (e) {
      var k = e.start || '——';
      (groups[k] = groups[k] || []).push(e);
    });
    Object.keys(groups).sort().forEach(function (k) {
      var lbl = h('div', { class: 'tlabel' }, [fmtT(k, day.loc)]);
      var cards = h('div', { class: 'tcards' }, groups[k].map(function (e) { return renderCard(e, day); }));
      var past = isToday && groups[k].every(function (e) { return e.end && !e.endNextDay && e.end < now.hm; });
      main.appendChild(h('section', { class: 'tgroup' + (past ? ' past' : ''), 'data-start': k }, [lbl, cards]));
    });
  }

  // Sessions NeurIPS normally records. After one ends we point to its official page, where registered
  // attendees sign in to watch the on-demand replay. We never host recordings ourselves.
  var REPLAY_TYPES = { 'oral-session': 1, 'invited-talk': 1, tutorial: 1, workshop: 1, talk: 1, 'test-of-time': 1, award: 1, 'town-hall': 1, remarks: 1, competition: 1,
    'expo-talk-panel': 1, 'expo-workshop': 1, 'creative-ai': 1, 'affinity-event': 1, 'reproducibility-track': 1, session: 1 };
  function replayUrl(e, day) {
    if (!REPLAY_TYPES[e.type] || !e.end) return '';
    var now = nowInLoc(day.loc);
    var over = now.date > day.date || (now.date === day.date && !e.endNextDay && e.end <= now.hm);
    if (!over) return '';
    var links = (DETAILS[e.id] || {}).links || [];
    var off = links.find(function (l) { return /neurips\.cc\/virtual/.test(l.url); });
    return off ? off.url : '';
  }
  // Team mirror only (not the public ark1st mirror): Drive links per session, or one shared folder.
  // The links are NOT in this repo: they come from the private worker and only for someone who entered the team code.
  var PUBLIC_MIRROR = /(^|\.)ark1st\.github\.io$/.test(location.hostname);
  var REPLAY = {};
  try { REPLAY = JSON.parse(localStorage.getItem('nips_replay') || '{}') || {}; } catch (e) { REPLAY = {}; }
  function loadReplay(code) {
    code = code || localStorage.getItem('nips_team') || sync.code || '';
    if (PUBLIC_MIRROR || !SYNC_API || !/^[a-z0-9]{20,40}$/.test(code)) return Promise.resolve(false);
    return fetch(SYNC_API + '/api/replay/' + code, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) {
        if (r.status === 404 && code === localStorage.getItem('nips_team')) localStorage.removeItem('nips_team');
        if (r.status === 404 && (code === sync.code || !sync.code)) { localStorage.removeItem('nips_replay'); REPLAY = {}; }
        return false;
      }
      return r.json().then(function (d) {
        REPLAY = d || {}; if (code !== sync.code) localStorage.setItem('nips_team', code); localStorage.setItem('nips_replay', JSON.stringify(REPLAY));
        return true;
      });
    }).catch(function () { return false; });
  }
  function driveUrl(e) {
    if (PUBLIC_MIRROR) return '';
    return (REPLAY.events || {})[e.id] || REPLAY.folder || '';
  }
  // note editor: autosaves while typing; writing the first note also pins the item
  function noteEditor(kind, id, pin, onChange) {
    var has = !!getNote(kind, id);
    var sec = h('details', has ? { class: 'msec nt-sec', open: '' } : { class: 'msec nt-sec' });
    var saved = h('span', { class: 'nt-saved' }, ['']);
    sec.appendChild(h('summary', null, [t('nt_title'), saved]));
    var ta = h('textarea', { class: 'nt-ta', rows: '3', placeholder: t('nt_ph'), maxlength: String(NOTE_MAX) });
    ta.value = getNote(kind, id);
    var timer = null;
    function flush() {
      clearTimeout(timer); timer = null;
      var txt = ta.value, had = !!getNote(kind, id);
      if (!setNote(kind, id, txt)) return;
      if (txt.trim() && !had && pin) pin();
      saved.textContent = t('nt_saved');
      setTimeout(function () { saved.textContent = ''; }, 1600);
      if (onChange) onChange(getNote(kind, id));
    }
    ta.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(flush, 700); });
    ta.addEventListener('blur', flush);
    ta.addEventListener('keydown', function (ev) { ev.stopPropagation(); });   // Esc / shortcuts stay inside the box
    sec.appendChild(ta);
    sec.appendChild(h('div', { class: 'nt-row' }, [
      h('span', { class: 'nt-hint' }, [t('nt_pinned')]),
      h('button', { class: 'nt-del', onclick: function () { ta.value = ''; flush(); } }, [t('nt_del')])
    ]));
    sec._flush = flush;
    return sec;
  }
  function notePreview(kind, id) {
    var n = getNote(kind, id);
    if (!n) return null;
    var one = n.replace(/\s+/g, ' ');
    return h('div', { class: 'card-note' }, ['📝 ' + (one.length > 90 ? one.slice(0, 90) + '…' : one)]);
  }

  function renderCard(e, day, ctxLabel) {
    var g = TYPE_GROUP[e.type] || 'ops';
    var color = GROUP_COLOR[g];
    var compact = (g === 'ops');
    var times = fmtRange(e, day.loc, ' +1');
    var pinned = !!wish.events[e.id];
    var card;
    function onOpen() {
      if (card._lpFired) { card._lpFired = false; return; }
      openEvent(e, day);
    }
    if (compact) {
      card = h('button', {
        class: 'card compact' + (pinned ? ' pinned' : ''), style: '--tc:' + color,
        title: t('wish_hint'), onclick: onOpen
      }, [
        h('h3', null, [loc(e.title)]),
        h('span', { class: 'times' }, [times]),
        notePreview('e', e.id)
      ]);
    } else {
      var subs = [];
      if (e.speaker) subs.push(e.speaker);
      else if (e.organizers) subs.push(e.organizers);
      card = h('button', {
        class: 'card' + (pinned ? ' pinned' : ''), style: '--tc:' + color,
        title: t('wish_hint'), onclick: onOpen
      }, [
        h('div', { class: 'rowtop' }, [
          h('span', { class: 'badge' }, [loc(e.typeName)]),
          h('span', { class: 'times' }, [times]),
          e.room ? h('span', { class: 'room' }, ['· ' + roomWithFloor(e.room)]) : null,
          replayUrl(e, day) ? h('span', { class: 'replay-badge' }, ['▶ ' + t('replay')]) : null
        ]),
        h('h3', null, [loc(e.title)]),
        subs.length ? h('div', { class: 'sub' }, [subs.join(' · ')]) : null,
        (e.posterLoc && e.posterLoc.length) ? h('div', { class: 'posterloc' }, [
          '📍 ' + (state.lang === 'ko' ? '포스터: ' : 'Posters: ') + e.posterLoc.join(' / ')
        ]) : null,
        e.nPapers ? h('div', { class: 'npapers' }, [
          state.lang === 'ko' ? '발표 ' + e.nPapers + '편' : e.nPapers + ' papers'
        ]) : null,
        notePreview('e', e.id),
        ctxLabel ? h('div', { class: 'ctx' }, [ctxLabel]) : null
      ]);
    }
    longPress(card, function () {
      toggleEventPin(e);
      card.classList.toggle('pinned', !!wish.events[e.id]);
      var chip = document.querySelector('.chip-wish');
      if (chip) {
        var n = wishCount();
        chip.textContent = '⭐ ' + t('wish') + (n ? ' ' + n : '');
      }
      if (state.chip === 'wish') renderMain();
    });
    return card;
  }

  // pinned events + sessions of pinned papers on one day, in time order -> [{ev, papers:[...]}]
  function wishDayItems(day) {
    var items = [];
    day.events.forEach(function (e) {
      if (wish.events[e.id]) items.push({ ev: e, papers: [] });
    });
    Object.keys(wish.papers).forEach(function (pid) {
      var w = wish.papers[pid];
      var hit = w.s && EV_INDEX[w.s];
      if (!hit || hit.day.day !== day.day) return;
      var found = items.find(function (it) { return it.ev.id === hit.ev.id; });
      if (!found) { found = { ev: hit.ev, papers: [] }; items.push(found); }
      found.papers.push(Object.assign({ id: pid }, w));
    });
    items.sort(function (a, b) { return (a.ev.start || '').localeCompare(b.ev.start || ''); });
    return items;
  }
  // ---------------- wishlist day view ----------------
  function renderWishDay(main, day) {
    main.appendChild(h('div', { class: 'date-heading' }, [loc(day.dateFull) + ' — ⭐ ' + t('wish')]));

    var items = wishDayItems(day);
    if (!items.length) {
      main.appendChild(h('div', { class: 'empty' }, [t('wish_empty')]));
      return;
    }

    // route strip: time + room(floor) hops
    var hops = [];
    items.forEach(function (it) {
      if (!it.ev.start) return;
      var label = it.ev.start + ' ' + (it.ev.room ? roomWithFloor(it.ev.room) : loc(it.ev.title).slice(0, 14));
      if (!hops.length || hops[hops.length - 1] !== label) hops.push(label);
    });
    if (hops.length > 1 || (hops.length === 1 && items.length)) {
      main.appendChild(h('div', { class: 'route-strip' }, [
        h('span', { class: 'route-label' }, [t('route')]),
        h('span', { class: 'route-hops' }, [hops.join('  →  ')]),
        day.loc === 'sydney' ? h('button', { class: 'now-btn route-map', onclick: function () { openMap(null, day.day, 'route'); } }, [t('m_route_btn')]) : null
      ]));
    }

    // grouped timeline
    var groups = {};
    items.forEach(function (it) {
      var k = it.ev.start || '——';
      (groups[k] = groups[k] || []).push(it);
    });
    Object.keys(groups).sort().forEach(function (k) {
      var cards = h('div', { class: 'tcards' }, []);
      groups[k].forEach(function (it) {
        cards.appendChild(renderCard(it.ev, day));
        if (it.papers.length) {
          it.papers.sort(function (a, b) { return (a.time || a.pos || '').localeCompare(b.time || b.pos || ''); });
          var box = h('div', { class: 'wish-papers' }, [
            h('div', { class: 'pcount' }, [t('pinned_papers') + ' · ' + it.papers.length])
          ]);
          cards.appendChild(box);
          loadPapers(papersRef(it.ev)).then(function (full) {
            var map = {};
            (full || []).forEach(function (fp) { map[fp.id] = fp; });
            box.appendChild(h('div', null, it.papers.map(function (w) {
              return renderPaperItem(map[w.id] || w, { sid: it.ev.id });
            })));
          });
        }
      });
      main.appendChild(h('section', { class: 'tgroup' }, [
        h('div', { class: 'tlabel' }, [fmtT(k, day.loc)]), cards
      ]));
    });
  }


  // ---------------- wishlist timetable (week grid) ----------------
  // pinned events + sessions of pinned papers -> [{ev, day, papers:[]}]
  function wishItems() {
    var items = {}, out = [];
    Object.keys(wish.events).forEach(function (id) {
      var hit = EV_INDEX[id];
      if (hit && !items[id]) { items[id] = { ev: hit.ev, day: hit.day, papers: [] }; out.push(items[id]); }
    });
    Object.keys(wish.papers).forEach(function (pid) {
      var w = wish.papers[pid], hit = w.s && EV_INDEX[w.s];
      if (!hit) return;
      if (!items[w.s]) { items[w.s] = { ev: hit.ev, day: hit.day, papers: [], viaPaper: true }; out.push(items[w.s]); }
      items[w.s].papers.push(Object.assign({ id: pid }, w));
    });
    return out;
  }
  // poster boards can be missing (pinned before boards were assigned, or added via MCP) or
  // reassigned by a data refresh: re-read them from the session files once per paper per load
  var wishMetaSeen = {};
  function refreshWishMeta() {
    var refs = {};
    Object.keys(wish.papers).forEach(function (pid) {
      if (wishMetaSeen[pid]) return;
      wishMetaSeen[pid] = 1;
      var hit = wish.papers[pid].s && EV_INDEX[wish.papers[pid].s];
      if (hit) refs[papersRef(hit.ev)] = 1;
    });
    var keys = Object.keys(refs);
    if (!keys.length) return;
    Promise.all(keys.map(function (ref) {
      return loadPapers(ref).then(function (list) {
        var changed = false;
        (list || []).forEach(function (fp) {
          var w = wish.papers[fp.id];
          if (w && fp.pos && w.pos !== fp.pos) { w.pos = fp.pos; changed = true; }
        });
        return changed;
      }, function () { return false; });
    })).then(function (rs) {
      if (!rs.some(Boolean)) return;
      saveWish();
      if (!document.querySelector('.overlay')) render();
    });
  }
  function wishByLoc() {
    var c = {};
    wishItems().forEach(function (it) { c[it.day.loc] = (c[it.day.loc] || 0) + 1; });
    return c;
  }
  function hmMin(s) { var p = (s || '0:0').split(':'); return (+p[0]) * 60 + (+p[1]); }
  function addDays(iso, n) {
    var d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }
  function dowOf(iso) { return new Date(iso + 'T12:00:00Z').getUTCDay(); }

  function renderWeek(main) {
    refreshWishMeta();
    var locId = state.loc;
    var shift = state.tz === 'kst' ? (9 - (UTC_OFF[locId] || 9)) * 60 : 0;
    var dates = locDays(locId).map(function (d) { return d.date; });
    var blocks = [], untimed = [];
    wishItems().forEach(function (it) {
      if (it.day.loc !== locId) return;
      if (!it.ev.start) { untimed.push(it); return; }
      var s = hmMin(it.ev.start), e = it.ev.end ? hmMin(it.ev.end) : s + 60;
      if (it.ev.endNextDay || e <= s) e += 1440;
      s += shift; e += shift;
      var off = Math.floor(s / 1440);
      s -= off * 1440; e -= off * 1440;
      blocks.push({ it: it, date: addDays(it.day.date, off), s: s, e: Math.min(e, 1440) });
    });
    blocks.forEach(function (b) { if (dates.indexOf(b.date) < 0) dates.push(b.date); });
    dates.sort();
    // fill gaps so the columns read as consecutive weekdays
    var cols = [];
    for (var d = dates[0]; d <= dates[dates.length - 1]; d = addDays(d, 1)) cols.push(d);

    main.appendChild(h('div', { class: 'wk-head' }, [
      h('h2', null, [t('wk_title')]),
      h('p', null, [t('wk_desc')]),
      h('div', { class: 'wk-meta' }, [loc(LOCS[locId].name) + ' · ' + tzAbbr(locId)]),
      locId === 'sydney' ? h('button', { class: 'now-btn', onclick: function () { openMap(null, null, 'route'); } }, [t('m_route_btn')]) : null,
      SYNC_API ? renderSyncBox() : null
    ]));

    var lo = 8 * 60, hi = 18 * 60;
    if (blocks.length) {
      lo = Math.min.apply(null, blocks.map(function (b) { return b.s; }));
      hi = Math.max.apply(null, blocks.map(function (b) { return b.e; }));
      lo = Math.floor(lo / 60) * 60; hi = Math.ceil(hi / 60) * 60;
      if (hi - lo < 4 * 60) hi = Math.min(1440, lo + 4 * 60);
    }
    var PX = 54;   // px per hour
    var height = (hi - lo) / 60 * PX;
    var now = nowInLoc(locId), nowMin = state.tz === 'kst' ? null : hmMin(now.hm);

    var grid = h('div', { class: 'wk', style: 'grid-template-columns:44px repeat(' + cols.length + ',minmax(var(--wkmin,118px),1fr))' });
    grid.appendChild(h('div', { class: 'wk-corner' }, [tzAbbr(locId)]));
    cols.forEach(function (iso) {
      var dow = dowOf(iso), conf = locDays(locId).find(function (x) { return x.date === iso; });
      grid.appendChild(h('div', { class: 'wk-dh' + (dow === 0 ? ' sun' : dow === 6 ? ' sat' : '') + (now.date === iso && !shift ? ' today' : '') }, [
        h('b', null, [t('wk_dows')[dow]]),
        h('span', null, [(+iso.slice(5, 7)) + '/' + (+iso.slice(8, 10))]),
        conf && conf.note ? h('i', null, [loc(conf.note)]) : null
      ]));
    });
    var axis = h('div', { class: 'wk-axis', style: 'height:' + height + 'px' });
    for (var m = lo; m < hi; m += 60) {
      axis.appendChild(h('span', { style: 'top:' + ((m - lo) / 60 * PX) + 'px' }, [String(m / 60).padStart(2, '0') + ':00']));
    }
    grid.appendChild(axis);
    cols.forEach(function (iso) {
      var isConf = locDays(locId).some(function (x) { return x.date === iso; });
      var col = h('div', { class: 'wk-col' + (!isConf && !shift ? ' off' : ''), style: 'height:' + height + 'px;background-size:100% ' + PX + 'px' });
      var bs = blocks.filter(function (b) { return b.date === iso; }).sort(function (a, b) { return a.s - b.s || b.e - a.e; });
      // pack overlapping blocks into lanes, cluster by cluster
      var cluster = [], clusterEnd = -1;
      function flush() {
        var lanes = [];
        cluster.forEach(function (b) {
          var k = 0; while (lanes[k] != null && lanes[k] > b.s) k++;
          lanes[k] = b.e; b.lane = k;
        });
        cluster.forEach(function (b) { b.nl = lanes.length; });
        cluster = []; clusterEnd = -1;
      }
      bs.forEach(function (b) {
        if (cluster.length && b.s >= clusterEnd) flush();
        cluster.push(b); clusterEnd = Math.max(clusterEnd, b.e);
      });
      flush();
      bs.forEach(function (b) { col.appendChild(renderWeekBlock(b, lo, PX)); });
      if (nowMin != null && now.date === iso && nowMin >= lo && nowMin <= hi) {
        col.appendChild(h('div', { class: 'wk-now', style: 'top:' + ((nowMin - lo) / 60 * PX) + 'px' }));
      }
      grid.appendChild(col);
    });
    main.appendChild(h('div', { class: 'wk-scroll' }, [grid]));

    if (!blocks.length && !untimed.length) {
      main.appendChild(h('div', { class: 'empty wk-empty' }, [
        h('div', null, [t('wk_empty')]),
        h('button', { class: 'now-btn', onclick: function () { setView('schedule'); } }, [t('wk_go')])
      ]));
    }
    if (untimed.length) {
      main.appendChild(h('div', { class: 'date-heading' }, [t('wk_untimed')]));
      main.appendChild(h('div', { class: 'tcards' }, untimed.map(function (it) { return renderCard(it.ev, it.day); })));
    }
  }

  function renderSyncBox() {
    var box = h('details', { class: 'syncbox' + (sync.code ? ' linked' : '') });
    if (sync.code && sync.err) box.setAttribute('open', '');
    box.appendChild(h('summary', null, [t('sync_btn'), sync.code ? h('span', { class: 'sync-dot' + (sync.err ? ' err' : '') }) : null]));
    var body = h('div', { class: 'sync-body' }, [h('b', null, [t('sync_title')]), h('p', null, [t('sync_desc')])]);
    function copyRow(label, value) {
      var btn = h('button', { class: 'sync-copy', onclick: function () {
        (navigator.clipboard ? navigator.clipboard.writeText(value) : Promise.reject()).then(function () {
          btn.textContent = t('sync_copied'); setTimeout(function () { btn.textContent = t('sync_copy'); }, 1500);
        }).catch(function () { window.prompt(label, value); });
      } }, [t('sync_copy')]);
      return h('div', { class: 'sync-row' }, [h('span', { class: 'sync-lbl' }, [label]), h('code', null, [value]), btn]);
    }
    if (sync.code) {
      body.appendChild(copyRow(t('sync_mcp'), SYNC_API + '/mcp/' + sync.code));
      body.appendChild(h('p', { class: 'sync-how' }, [t('sync_how')]));
      body.appendChild(copyRow(t('sync_code'), sync.code));
      body.appendChild(h('p', { class: 'sync-warn' }, ['⚠ ' + t('sync_secret')]));
      body.appendChild(h('div', { class: 'sync-foot' }, [
        sync.err ? h('button', { class: 'sync-copy', onclick: function () { sync.fails = 0; sync.err = false; (localStorage.getItem('nips_sync_dirty') ? pushWish : pullWish)(); render(); openSyncBox(); } }, [t('sync_retry')]) : null,
        h('span', null, [sync.err ? t('sync_err') + (sync.why === 'offline' ? ' (' + t('sync_offline') + ')' : sync.why ? ' (' + sync.why + ')' : '') : t('sync_last') + ': ' + (sync.last ? new Date(sync.last).toLocaleString(state.lang === 'ko' ? 'ko-KR' : 'en-US') : t('sync_never'))]),
        h('button', { class: 'sync-unlink', onclick: function () {
          sync.code = ''; localStorage.removeItem('nips_sync_code'); localStorage.removeItem('nips_sync_dirty'); render();
        } }, [t('sync_unlink')])
      ]));
    } else {
      var input = h('input', { type: 'text', placeholder: t('sync_code_ph'), autocomplete: 'off', spellcheck: 'false' });
      var msg = h('span', { class: 'sync-msg' });
      body.appendChild(h('button', { class: 'now-btn', onclick: function () {
        linkSync(newSyncCode()).then(function () { loadReplay(); render(); openSyncBox(); });
      } }, [t('sync_new')]));
      body.appendChild(h('div', { class: 'sync-have' }, [
        h('span', null, [t('sync_have')]), input,
        h('button', { class: 'sync-copy', onclick: function () {
          var c = input.value.trim().toLowerCase();
          if (!CODE_RE.test(c)) { msg.textContent = t('sync_bad'); return; }
          linkSync(c).then(function () { return loadReplay(); }).then(function () { render(); openSyncBox(); });
        } }, [t('sync_link')]), msg
      ]));
    }
    var replayOn = !!(REPLAY.folder || Object.keys(REPLAY.events || {}).length || localStorage.getItem('nips_replay'));
    if (replayOn) { body.appendChild(h('div', { class: 'sync-msg' }, [t('team_on')])); box.appendChild(body); return box; }
    var tin = h('input', { type: 'text', placeholder: t('team_ph'), autocomplete: 'off', spellcheck: 'false' });
    var tmsg = h('span', { class: 'sync-msg' }, [localStorage.getItem('nips_team') ? t('team_on') : '']);
    body.appendChild(h('div', { class: 'sync-have' }, [
      h('span', null, [t('team_lbl')]), tin,
      h('button', { class: 'sync-copy', onclick: function () {
        loadReplay(tin.value.trim().toLowerCase()).then(function (ok) { tmsg.textContent = ok ? t('team_on') : t('team_bad'); if (ok) tin.value = ''; });
      } }, [t('sync_link')]), tmsg
    ]));
    box.appendChild(body);
    return box;
  }
  function openSyncBox() { var b = document.querySelector('.syncbox'); if (b) b.setAttribute('open', ''); }

  function renderWeekBlock(b, lo, PX) {
    var e = b.it.ev, g = TYPE_GROUP[e.type] || 'ops';
    var top = (b.s - lo) / 60 * PX, ht = Math.max(22, (b.e - b.s) / 60 * PX - 2);
    var w = 100 / b.nl;
    var hm = function (m) { return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
    var papers = b.it.papers;
    var el = h('button', {
      class: 'wk-b' + (b.it.viaPaper ? ' via-paper' : '') + (ht < 44 ? ' tiny' : ''),
      style: '--tc:' + GROUP_COLOR[g] + ';top:' + top + 'px;height:' + ht + 'px;left:calc(' + (b.lane * w) + '% + 2px);width:calc(' + w + '% - 4px)',
      title: loc(e.title) + '\n' + hm(b.s) + '–' + hm(b.e) + (e.room ? ' · ' + e.room : ''),
      onclick: function () { openEvent(e, b.it.day); }
    }, [
      h('span', { class: 'wk-t' }, [hm(b.s) + (e.room ? ' · ' + e.room : '')]),
      h('b', null, [loc(e.title)]),
      papers.length ? h('span', { class: 'wk-p' }, ['⭐ ' + t('wk_papers').replace('{n}', papers.length)]) : null,
      papers.length ? h('ul', null, papers.slice().sort(function (a, c) { return (a.pos || '~').localeCompare(c.pos || '~'); }).slice(0, 8).map(function (p) {
        return h('li', null, [p.pos ? h('span', { class: 'wk-pos' }, [p.pos]) : null, loc(p)]);
      })) : null
    ]);
    return el;
  }

  // ---------------- search ----------------
  function renderSearch(main) {
    var q = state.q.toLowerCase();
    var evHits = [];
    SCHED.days.forEach(function (d) {
      if (!locOn(d.loc)) return;
      d.events.forEach(function (e) {
        if (!eventMatchesChip(e)) return;
        var hay = [e.title.en, e.title.ko, e.speaker, e.organizers, e.room].join(' ').toLowerCase();
        if (hay.indexOf(q) >= 0) evHits.push({ d: d, e: e });
      });
    });

    main.appendChild(h('div', { class: 'results-note' }, [
      '“' + state.q + '” — ' + t('results_events') + ' ' + evHits.length
    ]));

    if (evHits.length) {
      main.appendChild(h('div', { class: 'rsection' }, [t('results_events')]));
      var wrap = h('div', { class: 'tcards' });
      evHits.slice(0, 50).forEach(function (hit) {
        wrap.appendChild(renderCard(hit.e, hit.d, loc(LOCS[hit.d.loc].name) + ' · ' + loc(hit.d.label)));
      });
      main.appendChild(wrap);
    }

    // paper search
    var psec = h('div');
    main.appendChild(psec);
    if (!state.allPapersLoaded) {
      var btn = h('button', {
        class: 'load-all',
        onclick: function () {
          btn.disabled = true;
          btn.textContent = t('loading');
          loadAllPapers(function (done, total) { btn.textContent = t('loading') + ' ' + done + '/' + total; })
            .then(function () { renderMain(); });
        }
      }, [t('load_all').replace('{n}', totalPapers())]);
      psec.appendChild(btn);
    } else {
      var hits = [];
      sessionsWithPapers().forEach(function (it) {
        (window.NIPS_PAPERS[papersRef(it.ev)] || []).forEach(function (p) {
          var hay = ((p.en || '') + ' ' + (p.ko || '') + ' ' + (p.authors || '')).toLowerCase();
          if (hay.indexOf(q) >= 0) hits.push({ d: it.day, e: it.ev, p: p });
        });
      });
      psec.appendChild(h('div', { class: 'rsection' }, [t('results_papers') + ' · ' + hits.length]));
      var pw = h('div');
      hits.slice(0, 100).forEach(function (hit) {
        pw.appendChild(renderPaperItem(hit.p, {
          sid: hit.e.id,
          ctx: loc(LOCS[hit.d.loc].name) + ' · ' + loc(hit.d.label) + ' · ' + loc(hit.e.title) + (hit.e.room ? ' · ' + roomWithFloor(hit.e.room) : '')
        }));
      });
      if (hits.length > 100) pw.appendChild(h('div', { class: 'results-note' }, ['+' + (hits.length - 100)]));
      psec.appendChild(pw);
    }

    if (!evHits.length && state.allPapersLoaded === false) { /* note already shown */ }
    if (!evHits.length && state.allPapersLoaded && !main.querySelector('.paper')) {
      main.appendChild(h('div', { class: 'empty' }, [t('no_results')]));
    }
  }

  // ---------------- event modal ----------------
  function openEvent(e, day) {
    var det = DETAILS[e.id] || {};
    var overlay = h('div', { class: 'overlay', onclick: function (ev) { if (ev.target === overlay) close(); } });
    var noteSec = null, noteDirty = false;
    function close() {
      if (noteSec && noteSec._flush) noteSec._flush();
      overlay.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', onKey);
      if (noteDirty && !document.querySelector('.overlay')) { var y = window.scrollY; render(); window.scrollTo(0, y); }
    }
    function onKey(ev) { if (ev.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    var g = TYPE_GROUP[e.type] || 'ops';
    var times = fmtRange(e, day.loc, ' (+1)');
    var head = h('div', { class: 'modal-head' }, [
      h('div', { class: 'heads' }, [
        h('span', { class: 'badge', style: '--tc:' + GROUP_COLOR[g] }, [loc(e.typeName)]),
        h('h2', null, [loc(e.title)]),
        (state.lang === 'ko' && e.title.ko && e.title.en !== e.title.ko)
          ? h('div', { class: 'sub' }, [e.title.en]) : null,
        h('div', { class: 'meta' }, [
          h('span', null, ['🗓 ' + loc(day.dateFull)]),
          times ? h('span', null, ['🕐 ' + times + ' ' + tzAbbr(day.loc)]) : null,
          h('span', null, ['🌏 ' + loc(LOCS[day.loc].name)]),
          e.room ? (placeOf(e.room)
            ? h('button', { class: 'meta-map', title: t('m_open'), onclick: function () { close(); openMap(e.room, day.day, 'place'); } }, ['📍 ' + roomWithFloor(e.room) + ' ›'])
            : h('span', null, ['📍 ' + e.room])) : null,
          e.speaker ? h('span', null, ['🎤 ' + e.speaker]) : null,
          e.organizers ? h('span', null, ['👥 ' + e.organizers]) : null
        ])
      ]),
      h('button', { class: 'modal-close', onclick: close }, ['✕'])
    ]);

    var body = h('div', { class: 'modal-body' });

    // my note (first, so it is reachable even in a session with hundreds of papers)
    noteSec = noteEditor('e', e.id, function () { wish.events[e.id] = 1; saveWish(); }, function () { noteDirty = true; });
    body.appendChild(noteSec);

    // abstract / description
    if (det.abs) {
      var absHtml = (state.lang === 'ko' && det.abs.ko) ? det.abs.ko : det.abs.en;
      var sec = h('div', { class: 'msec' }, [
        h('h4', null, [t('abstract')]),
        h('div', { class: 'abs', html: absHtml })
      ]);
      if (state.lang === 'ko' && det.abs.ko) {
        var shown = false;
        var origBox = null;
        sec.appendChild(h('button', {
          class: 'lang-orig',
          onclick: function (ev) {
            shown = !shown;
            ev.target.textContent = shown ? t('hide_original') : t('show_original');
            if (shown && !origBox) {
              origBox = h('div', { class: 'abs', style: 'margin-top:8px', html: det.abs.en });
              sec.appendChild(origBox);
              typeset(origBox);
            } else if (origBox) { origBox.style.display = shown ? '' : 'none'; }
          }
        }, [t('show_original')]));
      }
      body.appendChild(sec);
      typeset(sec);
    }

    // workshop program (schedule + invited speakers) from the workshop's own site
    if (det.program) {
      renderProgram(body, det.program);
    }

    // speakers
    if (det.speakers && det.speakers.length) {
      body.appendChild(h('div', { class: 'msec' }, [
        h('h4', null, [t('speakers')]),
        h('div', null, det.speakers.map(function (sp) {
          var bio = sp.bio ? ((state.lang === 'ko' && sp.bio.ko) ? sp.bio.ko : sp.bio.en) : null;
          return h('div', { class: 'speaker-row' }, [
            h('div', { class: 'nm' }, [sp.name || '']),
            bio ? h('div', { class: 'bio' }, [bio]) : null
          ]);
        }))
      ]));
    }

    var rurl = replayUrl(e, day);
    var durl = rurl ? driveUrl(e) : '';
    if (rurl) body.appendChild(h('div', { class: 'msec' }, durl ? [
      h('a', { class: 'replay-btn', href: durl, target: '_blank', rel: 'noopener' }, ['▶ ' + t((REPLAY.events || {})[e.id] ? 'replay_drive' : 'replay_folder') + ' ↗']),
      h('div', { class: 'prog-note' }, [t('replay_drive_note') + ' ', h('a', { href: rurl, target: '_blank', rel: 'noopener' }, [t('replay_open') + ' ↗'])])
    ] : [
      h('a', { class: 'replay-btn', href: rurl, target: '_blank', rel: 'noopener' }, ['▶ ' + t('replay_open') + ' ↗']),
      h('div', { class: 'prog-note' }, [t('replay_note')])
    ]));

    // links
    if (det.links && det.links.length) {
      body.appendChild(h('div', { class: 'msec' }, [
        h('h4', null, [t('links')]),
        h('div', { class: 'linkrow' }, det.links.map(function (l) {
          return h('a', { href: l.url, target: '_blank', rel: 'noopener' }, [l.label + ' ↗']);
        }))
      ]));
    }

    // papers
    if (e.nPapers) {
      var plabel = e.type === 'oral-session' ? t('talks')
        : e.type === 'poster-session' ? t('posters') : t('accepted');
      var psec = h('div', { class: 'msec' }, [
        h('h4', null, [plabel + ' · ' + e.nPapers]),
        h('div', { class: 'spin' }, [t('loading')])
      ]);
      body.appendChild(psec);
      loadPapers(papersRef(e)).then(function (papers) {
        psec.innerHTML = '';
        psec.appendChild(h('h4', null, [plabel + ' · ' + papers.length]));
        if (e.oralPending) psec.appendChild(h('div', { class: 'prog-note' }, [t('oral_pending')]));
        psec.appendChild(renderPaperList(papers, e.id));
      });
    }

    var modal = h('div', { class: 'modal' }, [head, body]);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
  }

  // ---------------- workshop program (schedule + invited speakers) ----------------
  var KIND_ICON = {
    opening: '🎬', closing: '🏁', oral: '🎓', invited: '🎤', keynote: '⭐',
    poster: '📌', panel: '💬', break: '☕', lunch: '🍽', spotlight: '✨',
    contributed: '📄', award: '🏆', other: '•'
  };

  function renderProgram(body, prog) {
    var sec = h('div', { class: 'msec' }, [h('h4', null, [t('program')])]);

    // prominent poster-location banner (Hall / board numbers)
    if (prog.posterLoc && prog.posterLoc.length) {
      var note = prog.posterNote ? ((state.lang === 'ko' && prog.posterNote.ko) ? prog.posterNote.ko : prog.posterNote.en) : null;
      sec.appendChild(h('div', { class: 'poster-banner' }, [
        h('span', { class: 'pb-ico' }, ['📍']),
        h('span', null, [
          h('b', null, [state.lang === 'ko' ? '포스터 위치 ' : 'Poster location ']),
          prog.posterLoc.join('  ·  '),
          note ? h('div', { class: 'pb-note' }, [note]) : null
        ])
      ]));
    }

    // invited speakers
    if (prog.speakers && prog.speakers.length) {
      sec.appendChild(h('div', { class: 'prog-sub' }, [t('invited_speakers')]));
      sec.appendChild(h('div', { class: 'spk-chips' }, prog.speakers.map(function (sp) {
        return h('div', { class: 'spk-chip' }, [
          h('span', { class: 'spk-nm' }, [sp.name]),
          sp.affil ? h('span', { class: 'spk-af' }, [sp.affil]) : null
        ]);
      })));
    }

    // schedule table
    if (prog.schedule && prog.schedule.length) {
      var useKo = state.lang === 'ko';
      var rows = prog.schedule.map(function (it) {
        var label = (useKo && it.ko) ? it.ko : (it.en || '');
        var icon = KIND_ICON[it.kind] || KIND_ICON.other;
        var kindCls = ['break', 'lunch'].indexOf(it.kind) >= 0 ? ' prow-muted' : '';
        var sublist = null;
        if (it.items && it.items.length) {
          sublist = h('ol', { class: 'psub' }, it.items.map(function (s) {
            var sl = (useKo && s.ko) ? s.ko : (s.en || '');
            return h('li', null, [
              sl,
              s.speaker ? h('span', { class: 'psub-spk' }, [' — ' + s.speaker]) : null
            ]);
          }));
        }
        return h('div', { class: 'prow' + kindCls }, [
          h('div', { class: 'ptime' }, [it.time || '']),
          h('div', { class: 'pbody' }, [
            h('div', { class: 'psession' }, [
              h('span', { class: 'pkind' }, [icon + ' ']),
              label
            ]),
            it.speaker ? h('div', { class: 'pspk' }, ['🎤 ' + it.speaker]) : null,
            sublist
          ])
        ]);
      });
      var note = prog.tz ? (prog.tz + ' · ' + t('schedule_note')) : t('schedule_note');
      sec.appendChild(h('div', { class: 'prog-note' }, [note]));
      sec.appendChild(h('div', { class: 'ptable' }, rows));
    }

    body.appendChild(sec);
  }

  // ---------------- paper list w/ filter + incremental render ----------------
  function renderPaperList(papers, sid) {
    var wrap = h('div');
    var listEl = h('div');
    var count = h('div', { class: 'pcount' });
    // wishlisted papers float to the top (stable otherwise)
    var nWish = papers.filter(function (p) { return wish.papers[p.id]; }).length;
    if (nWish) papers = papers.filter(function (p) { return wish.papers[p.id]; })
      .concat(papers.filter(function (p) { return !wish.papers[p.id]; }));
    var filtered = papers;
    var shown = 0;
    var CHUNK = 60;

    var curQ = '', curTag = '';
    function applyFilter() {
      filtered = papers.filter(function (p) {
        if (curTag === 'wish') { if (!wish.papers[p.id]) return false; }
        else if (curTag && p.tag !== curTag) return false;
        if (!curQ) return true;
        var tagx = p.tag ? (p.tag + (p.tag === 'Oral' ? ' 구두' : ' 스포트라이트')) : '';
        return ((p.en || '') + ' ' + (p.ko || '') + ' ' + (p.authors || '') + ' ' + (p.inst || '') + ' ' + (p.pos || '') + ' ' + tagx).toLowerCase().indexOf(curQ) >= 0;
      });
      reset();
    }
    var finput = h('input', {
      type: 'search', placeholder: t('filter_papers'),
      oninput: debounce(function (ev) { curQ = ev.target.value.trim().toLowerCase(); applyFilter(); }, 200)
    });
    var nOral = papers.filter(function (p) { return p.tag === 'Oral'; }).length;
    var nSpot = papers.filter(function (p) { return p.tag === 'Spotlight'; }).length;
    var tagChips = null;
    if (nOral || nSpot || nWish) {
      var defs = [['', t('tag_all') + ' ' + papers.length]];
      if (nWish) defs.push(['wish', '⭐ ' + (state.lang === 'ko' ? '위시리스트' : 'Wishlist') + ' ' + nWish]);
      if (nOral) defs.push(['Oral', '🎓 ' + (state.lang === 'ko' ? '오럴' : 'Oral') + ' ' + nOral]);
      if (nSpot) defs.push(['Spotlight', '✨ ' + (state.lang === 'ko' ? '스포트라이트' : 'Spotlight') + ' ' + nSpot]);
      tagChips = h('div', { class: 'chips tagchips' }, defs.map(function (d) {
        var b = h('button', { class: 'chip' + (d[0] === curTag ? ' on' : ''), onclick: function () {
          curTag = d[0];
          tagChips.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on'); applyFilter();
        } }, [d[1]]);
        return b;
      }));
    }

    function updateCount() {
      count.textContent = Math.min(shown, filtered.length) + ' ' + t('shown') + t('of') + filtered.length;
    }
    function renderChunk() {
      var frag = document.createDocumentFragment();
      var end = Math.min(shown + CHUNK, filtered.length);
      for (var i = shown; i < end; i++) frag.appendChild(renderPaperItem(filtered[i], { sid: sid }));
      shown = end;
      listEl.insertBefore(frag, sentinel);
      updateCount();
    }
    var sentinel = h('div', { class: 'loadmore-sentinel' });
    listEl.appendChild(sentinel);
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && shown < filtered.length) renderChunk();
    }, { rootMargin: '600px' });
    io.observe(sentinel);

    function reset() {
      listEl.querySelectorAll('.paper').forEach(function (n) { n.remove(); });
      shown = 0;
      renderChunk();
    }

    wrap.appendChild(h('div', { class: 'paperfilter' }, [finput]));
    if (tagChips) wrap.appendChild(tagChips);
    wrap.appendChild(count);
    wrap.appendChild(listEl);
    renderChunk();
    return wrap;
  }

  // ---------------- poster + OpenReview insight (data/ins/<id>.json) ----------------
  var POSTER_BASE = 'https://min-kang-3b.github.io/neurips2026-posters/p/';
  function renderInsight(p, bodyEl) {
    var box = h('div', { class: 'ins' }, [h('div', { class: 'ins-loading' }, [t('loading')])]);
    bodyEl.insertBefore(box, bodyEl.querySelector('.plinks'));
    fetch('data/ins/' + p.id + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
      box.innerHTML = '';
      var ko = state.lang === 'ko';
      var ps = d.ps, rs = d.rs, or = d.or;
      if (d.img || ps) {
        var sec = h('div', { class: 'ins-sec' }, [h('div', { class: 'ins-h' }, ['🖼 ' + t('ins_poster')])]);
        if (d.img) {
          var src = POSTER_BASE + (d.img === 1 ? p.id : d.img) + '.webp';
          sec.appendChild(h('a', { href: src, target: '_blank', rel: 'noopener', class: 'ins-img', onclick: function (e) { e.stopPropagation(); } }, [
            h('img', { src: src, loading: 'lazy', alt: 'poster' })
          ]));
        }
        if (ps) {
          var tl = ko ? (ps.tldr_ko || ps.tldr_en) : (ps.tldr_en || ps.tldr_ko);
          if (tl) sec.appendChild(h('div', { class: 'ins-tldr' }, [tl]));
          var dl = [];
          if (ps.problem) dl.push(h('div', null, [h('b', null, [t('ins_problem') + ' ']), ps.problem]));
          if (ps.method) dl.push(h('div', null, [h('b', null, [t('ins_method') + ' ']), ps.method]));
          if (dl.length) sec.appendChild(h('div', { class: 'ins-dl' }, dl));
          if (ps.results && ps.results.length) sec.appendChild(h('ul', { class: 'ins-res' }, ps.results.map(function (x) { return h('li', null, [x]); })));
          var meta = [];
          if (ps.datasets && ps.datasets.length) meta.push(h('span', null, ['📊 ' + ps.datasets.slice(0, 6).join(', ')]));
          if (ps.code && /^https?:/.test(ps.code)) meta.push(h('a', { href: ps.code, target: '_blank', rel: 'noopener' }, ['💻 ' + t('ins_code') + ' ↗']));
          if (meta.length) sec.appendChild(h('div', { class: 'ins-meta' }, meta));
          sec.appendChild(h('div', { class: 'ins-note' }, [t('ins_auto')]));
        }
        box.appendChild(sec);
      }
      if (or || rs) {
        var rsec = h('div', { class: 'ins-sec' }, [h('div', { class: 'ins-h' }, ['📝 ' + t('ins_reviews')])]);
        if (or) {
          var chips = [];
          if (or.decision) chips.push(h('span', { class: 'ins-chip dec' }, [or.decision]));
          if (or.ratings && or.ratings.length) chips.push(h('span', { class: 'ins-chip' }, [t('ins_rating') + ' ' + or.ratings.join(' · ') + '  (' + t('ins_avg') + ' ' + or.avg + ')']));
          if (or.conf != null) chips.push(h('span', { class: 'ins-chip' }, [t('ins_conf') + ' ' + or.conf]));
          var sub = or.sub || {};
          var sk = ['quality', 'clarity', 'significance', 'originality'].filter(function (k) { return sub[k] != null; });
          if (sk.length) chips.push(h('span', { class: 'ins-chip' }, [sk.map(function (k) { return t('ins_' + k) + ' ' + sub[k]; }).join(' · ')]));
          rsec.appendChild(h('div', { class: 'ins-chips' }, chips));
        }
        if (rs) {
          if (rs.one) rsec.appendChild(h('div', { class: 'ins-tldr' }, [rs.one]));
          var cols = [];
          if (rs.pros && rs.pros.length) cols.push(h('div', { class: 'ins-col pro' }, [h('b', null, ['👍 ' + t('ins_pros')]), h('ul', null, rs.pros.map(function (x) { return h('li', null, [x]); }))]));
          if (rs.cons && rs.cons.length) cols.push(h('div', { class: 'ins-col con' }, [h('b', null, ['👎 ' + t('ins_cons')]), h('ul', null, rs.cons.map(function (x) { return h('li', null, [x]); }))]));
          if (cols.length) rsec.appendChild(h('div', { class: 'ins-cols' }, cols));
          if (rs.debate) rsec.appendChild(h('div', { class: 'ins-dl' }, [h('b', null, ['⚖️ ' + t('ins_debate') + ' ']), rs.debate]));
          rsec.appendChild(h('div', { class: 'ins-note' }, [t('ins_auto_rev')]));
        }
        if (or && or.or) rsec.appendChild(h('div', { class: 'plinks linkrow' }, [h('a', { href: 'https://openreview.net/forum?id=' + or.or, target: '_blank', rel: 'noopener' }, [t('ins_full_reviews') + ' ↗'])]));
        box.appendChild(rsec);
      }
    }).catch(function () { box.remove(); });
  }

  function renderPaperItem(p, opts) {
    opts = opts || {};
    var title = (state.lang === 'ko' && p.ko) ? p.ko : (p.en || '');
    var expanded = false;
    var bodyEl = null;
    var pinned = !!wish.papers[p.id];
    var item = h('div', { class: 'paper' + (opts.ctx ? ' paper-hit' : '') + (pinned ? ' pinned' : '') });
    var tags = [];
    if (p.tag) {
      var tcls = p.tag === 'Oral' ? 'ptag-oral' : 'ptag-spot';
      var tlabel = p.tag === 'Oral'
        ? (state.lang === 'ko' ? '🎓 구두' : '🎓 Oral')
        : (state.lang === 'ko' ? '✨ 스포트라이트' : '✨ Spotlight');
      tags.push(h('span', { class: 'ptag ' + tcls }, [tlabel]));
    }
    if (p.time) tags.push(h('span', { class: 'ptag oraltime' }, [p.time]));
    if (p.psess) {
      var ps = p.psess.replace(/^(Sydney|Atlanta|Paris) /, ''), psm = ps.match(/^Poster Session (\d+)$/);
      if (psm) ps = (state.lang === 'ko' ? '포스터 ' : 'Poster ') + psm[1];
      tags.push(h('span', { class: 'ptag', title: p.psess }, ['📌 ' + ps]));
    }
    if (p.pos) tags.push(h('span', { class: 'ptag' }, [p.pos]));
    if (p.rv != null) tags.push(h('span', { class: 'ptag ptag-rv', title: t('ins_rating') }, ['★ ' + Number(p.rv).toFixed(1)]));
    if (p.pz) tags.push(h('span', { class: 'ptag ptag-pz', title: t('ins_poster') }, ['🖼']));
    if (opts.score != null) tags.push(h('span', { class: 'ptag match' }, [t('s_match') + ' ' + opts.score]));
    var btn = h('button', {
      title: t('wish_hint'),
      onclick: function () {
        if (btn._lpFired) { btn._lpFired = false; return; }
        if (!bodyEl && !p.abs && opts.ref && !p._loaded) {
          p._loaded = true;
          loadPapers(opts.ref).then(function (list) {
            var f = (list || []).find(function (x) { return x.id === p.id; });
            if (f) ['abs', 'absKo', 'link', 'psess', 'pos', 'ins', 'rv', 'pz'].forEach(function (k) { if (f[k] && !p[k]) p[k] = f[k]; });
            btn.click();
          });
          return;
        }
        expanded = !expanded;
        if (expanded && !bodyEl) {
          var useKoAbs = state.lang === 'ko' && p.absKo;
          var absHtml = useKoAbs ? p.absKo : p.abs;
          bodyEl = h('div', { class: 'pbody' }, [
            (state.lang === 'ko' && p.ko && p.en) ? h('div', { class: 'sub-en' }, [t('view_original_title') + ': ' + p.en]) : null,
            absHtml ? h('div', { class: 'abs', html: absHtml }) : null,
            p.link ? h('div', { class: 'plinks linkrow' }, [
              h('a', { href: p.link, target: '_blank', rel: 'noopener' }, [(/openreview/.test(p.link) ? 'OpenReview' : 'Link') + ' ↗'])
            ]) : null
          ]);
          if (useKoAbs && p.abs) {
            var shownOrig = false;
            var origEl = null;
            bodyEl.insertBefore(h('button', {
              class: 'lang-orig',
              onclick: function (ev2) {
                ev2.stopPropagation();
                shownOrig = !shownOrig;
                ev2.target.textContent = shownOrig ? t('hide_original') : t('show_original');
                if (shownOrig && !origEl) {
                  origEl = h('div', { class: 'abs', style: 'margin-top:8px', html: p.abs });
                  ev2.target.insertAdjacentElement('afterend', origEl);
                  typeset(origEl);
                } else if (origEl) origEl.style.display = shownOrig ? '' : 'none';
              }
            }, [t('show_original')]), bodyEl.querySelector('.plinks'));
          }
          item.appendChild(bodyEl);
          typeset(bodyEl);
          if (p.ins && p.id) renderInsight(p, bodyEl);
          if (p.id) bodyEl.appendChild(noteEditor('p', p.id, function () {
            if (!wish.papers[p.id]) { togglePaperPin(p, opts.sid); item.classList.add('pinned'); }
          }, function () {
            var prev = item.querySelector('.card-note');
            if (prev) prev.remove();
            var np = notePreview('p', p.id);
            if (np) btn.appendChild(np);
          }));
        } else if (bodyEl) bodyEl.style.display = expanded ? '' : 'none';
      }
    }, [
      tags.length ? h('div', { class: 'ptags' }, tags) : null,
      h('div', { class: 'pt' }, [title]),
      p.authors ? h('div', { class: 'pa' }, [p.authors]) : null,
      p.inst ? h('div', { class: 'pi' }, ['🏛 ' + p.inst]) : null,
      p.id ? notePreview('p', p.id) : null,
      opts.ctx ? h('div', { class: 'ctx' }, [opts.ctx]) : null
    ]);
    if (p.id) {
      longPress(btn, function () {
        togglePaperPin(p, opts.sid);
        item.classList.toggle('pinned', !!wish.papers[p.id]);
        var chip = document.querySelector('.chip-wish');
        if (chip) {
          var n = wishCount();
          chip.textContent = '⭐ ' + t('wish') + (n ? ' ' + n : '');
        }
      });
    }
    item.appendChild(btn);
    return item;
  }

  // ---------------- paper search tab ----------------
  var SX = { q: params.get('view') === 'search' ? (params.get('q') || '') : '', mode: localStorage.getItem('nips_smode') || 'kw',
             loc: 'all', kind: 'all', tagOnly: false, inst: '', limit: 50, results: null, msg: '' };
  if (params.get('mode') === 'sem') SX.mode = 'sem';
  var IDX = null, IDX_HAY = null, EMB = null, EXTRACTOR = null;
  function loadIndex() {
    if (IDX) return Promise.resolve(IDX);
    return new Promise(function (res) {
      var sc = document.createElement('script');
      sc.src = 'data/search/index.js';
      sc.onload = function () {
        IDX = window.NIPS_INDEX || { rows: [] };
        IDX_HAY = IDX.rows.map(function (r) {
          return { t: (r[2] + ' ' + r[3]).toLowerCase(), a: (r[4] || '').toLowerCase(), i: (r[5] || '').toLowerCase() };
        });
        res(IDX);
      };
      sc.onerror = function () { IDX = { rows: [] }; IDX_HAY = []; res(IDX); };
      document.head.appendChild(sc);
    });
  }
  function ensureSemantic(onProgress) {
    var tasks = [];
    if (!EMB) tasks.push(fetch(IDX.emb.file).then(function (r) { return r.arrayBuffer(); }).then(function (b) { EMB = new Int8Array(b); }));
    if (!EXTRACTOR) {
      tasks.push(import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.2').then(function (m) {
        return m.pipeline('feature-extraction', IDX.emb.model, { dtype: 'q8', progress_callback: onProgress });
      }).then(function (ex) { EXTRACTOR = ex; }));
    }
    return Promise.all(tasks);
  }
  function rowLoc(r) { var hit = EV_INDEX[r[1]]; return hit ? hit.day.loc : ''; }
  function passFilters(r) {
    if (!locOn(rowLoc(r))) return false;
    if (SX.loc !== 'all' && rowLoc(r) !== SX.loc) return false;
    if (SX.kind === 'main' && r[7]) return false;
    if (SX.kind === 'ws' && !r[7]) return false;
    if (SX.tagOnly && !r[6]) return false;
    if (SX.inst && (r[5] || '').split('; ').indexOf(SX.inst) < 0) return false;
    return true;
  }
  function keywordSearch(q) {
    var toks = q.toLowerCase().split(/\s+/).filter(Boolean);
    var out = [];
    IDX.rows.forEach(function (r, i) {
      var hy = IDX_HAY[i], score = 0;
      for (var k = 0; k < toks.length; k++) {
        var tk = toks[k];
        if (hy.t.indexOf(tk) >= 0) score += 3;
        else if (hy.i.indexOf(tk) >= 0) score += 2;
        else if (hy.a.indexOf(tk) >= 0) score += 1;
        else return;
      }
      out.push({ r: r, s: score + (r[6] ? 0.3 : 0) });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    return out;
  }
  function semanticSearch(q) {
    return EXTRACTOR('Represent this sentence for searching relevant passages: ' + q, { pooling: 'cls', normalize: true }).then(function (o) {
      var qv = o.data, dim = IDX.emb.dim, out = [];
      IDX.rows.forEach(function (r) {
        var row = r[8];
        if (row < 0) return;
        var base = row * dim, dot = 0;
        for (var k = 0; k < dim; k++) dot += EMB[base + k] * qv[k];
        out.push({ r: r, s: dot / 127 });
      });
      out.sort(function (a, b) { return b.s - a.s; });
      return out.slice(0, 400);
    });
  }
  function runSearch(view) {
    var q = SX.q.trim();
    try { history.replaceState(null, '', '?view=search' + (q ? '&q=' + encodeURIComponent(q) : '') + (SX.mode === 'sem' ? '&mode=sem' : '')); } catch (e) { /* file:// */ }
    if (!q) { SX.results = null; drawResults(view); return; }
    SX.limit = 50; SX.inst = '';
    var status = view.querySelector('.s-status');
    status.textContent = t('s_loading_index');
    loadIndex().then(function () {
      if (SX.mode === 'sem' && IDX.emb) {
        status.textContent = t('s_loading_model');
        return ensureSemantic(function (pr) {
          if (pr && pr.status === 'progress' && pr.total) status.textContent = t('s_loading_model') + ' ' + Math.round(pr.loaded / pr.total * 100) + '%';
        }).then(function () { return semanticSearch(q); }).catch(function () {
          SX.mode = 'kw'; SX.msg = t('s_sem_fail'); return keywordSearch(q);
        });
      }
      return keywordSearch(q);
    }).then(function (res) {
      status.textContent = '';
      SX.results = res;
      drawResults(view);
    });
  }
  function hitCtx(r) {
    var hit = EV_INDEX[r[1]];
    if (!hit) return '';
    var e = hit.ev, d = hit.day;
    return loc(LOCS[d.loc].name) + ' · ' + loc(d.label) + ' · ' + loc(e.title) +
      (e.start ? ' · ' + fmtRange(e, d.loc, ' +1') + ' ' + tzAbbr(d.loc) : '') + (e.room ? ' · ' + e.room : '');
  }
  function drawResults(view) {
    var box = view.querySelector('.s-results');
    box.innerHTML = '';
    if (SX.msg) { box.appendChild(h('div', { class: 'prog-note' }, [SX.msg])); SX.msg = ''; }
    if (!SX.results) return;
    var list = SX.results.filter(function (x) { return passFilters(x.r); });
    // institution facet over the top results (borrowed idea: who publishes on this topic)
    var top = list.slice(0, 200), cnt = {};
    top.forEach(function (x) { (x.r[5] ? x.r[5].split('; ') : []).forEach(function (n) { cnt[n] = (cnt[n] || 0) + 1; }); });
    var insts = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).slice(0, 10);
    box.appendChild(h('div', { class: 'results-note' }, ['“' + SX.q.slice(0, 80) + '” — ' + t(SX.mode === 'sem' ? 's_results_sem' : 's_results').replace('{n}', list.length.toLocaleString())]));
    if (SX.inst) {
      box.appendChild(h('button', { class: 'chip on', onclick: function () { SX.inst = ''; drawResults(view); } }, ['🏛 ' + SX.inst + ' ✕']));
    } else if (insts.length >= 3) {
      var maxc = cnt[insts[0]];
      box.appendChild(h('div', { class: 'instbox' }, [
        h('div', { class: 'prog-sub' }, [t('s_top_inst') + (SX.mode === 'sem' ? ' (top ' + top.length + ')' : '')]),
        h('div', { class: 'instbars' }, insts.map(function (n) {
          return h('button', { class: 'instbar', onclick: function () { SX.inst = n; drawResults(view); } }, [
            h('span', { class: 'ib-name' }, [n]),
            h('span', { class: 'ib-bar' }, [h('i', { style: 'width:' + Math.max(6, Math.round(cnt[n] / maxc * 100)) + '%' })]),
            h('span', { class: 'ib-n' }, [String(cnt[n])])
          ]);
        }))
      ]));
    }
    if (!list.length) { box.appendChild(h('div', { class: 'empty' }, [t('s_none')])); return; }
    var wrap = h('div');
    list.slice(0, SX.limit).forEach(function (x) {
      var r = x.r, hit = EV_INDEX[r[1]];
      var p = { id: r[0], en: r[2], ko: r[3], authors: r[4], inst: r[5], tag: r[6] };
      wrap.appendChild(renderPaperItem(p, {
        sid: r[1], ref: hit ? papersRef(hit.ev) : null, ctx: hitCtx(r),
        score: SX.mode === 'sem' ? Math.round(x.s * 100) : null
      }));
    });
    box.appendChild(wrap);
    if (list.length > SX.limit) {
      box.appendChild(h('button', { class: 'load-all', onclick: function () { SX.limit += 50; drawResults(view); } },
        [t('s_more') + ' (' + Math.min(SX.limit, list.length) + ' / ' + list.length + ')']));
    }
  }
  function renderSearchView(main) {
    var nAll = SCHED.days.reduce(function (a, d) { return a; }, 0);
    var view = h('div', { class: 'sv' });
    var ta = h('textarea', { class: 's-input', rows: '2', placeholder: t('s_ph') });
    ta.value = SX.q;
    function go() { SX.q = ta.value; runSearch(view); }
    ta.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); go(); } });
    function segBtn(cur, val, label, set) {
      return h('button', { class: cur === val ? 'on' : '', onclick: function () { set(val); } }, [label]);
    }
    var modeSeg = h('div', { class: 'seg' }, [
      segBtn(SX.mode, 'kw', t('s_mode_kw'), function (v) { SX.mode = v; localStorage.setItem('nips_smode', v); rerender(); }),
      segBtn(SX.mode, 'sem', t('s_mode_sem'), function (v) { SX.mode = v; localStorage.setItem('nips_smode', v); rerender(); })
    ]);
    function rerender() { main.innerHTML = ''; renderSearchView(main); }
    function filterChip(label, on, fn) { return h('button', { class: 'chip' + (on ? ' on' : ''), onclick: function () { fn(); rerenderKeep(); } }, [label]); }
    function rerenderKeep() { SX.q = ta.value; var r = SX.results; main.innerHTML = ''; renderSearchView(main); SX.results = r; drawResults(main.querySelector('.sv')); }
    if (SX.loc !== 'all' && !locOn(SX.loc)) SX.loc = 'all';
    var locChips = enabledLocs().length < 2 ? [] : [filterChip(t('s_all'), SX.loc === 'all', function () { SX.loc = 'all'; })].concat(enabledLocs().map(function (l) {
      return filterChip(loc(l.name), SX.loc === l.id, function () { SX.loc = l.id; });
    }));
    var kindChips = [
      filterChip(t('s_main'), SX.kind === 'main', function () { SX.kind = SX.kind === 'main' ? 'all' : 'main'; }),
      filterChip(t('s_ws'), SX.kind === 'ws', function () { SX.kind = SX.kind === 'ws' ? 'all' : 'ws'; }),
      filterChip(t('s_tag_only'), SX.tagOnly, function () { SX.tagOnly = !SX.tagOnly; })
    ];
    var examples = SX.mode === 'sem'
      ? ['RL for LLM reasoning', 'diffusion language models', 'protein design', 'LLM agent evaluation', 'mechanistic interpretability', 'genomics foundation models']
      : (state.lang === 'ko' ? ['강화학습', '확산 모델', '에이전트', 'KAIST', 'Seoul National University', '유전체'] : ['reinforcement learning', 'diffusion', 'agents', 'KAIST', 'Seoul National University', 'genomics']);
    var hasHangul = /[가-힣]/.test(SX.q);
    view.appendChild(h('div', { class: 's-head' }, [
      h('h2', null, [t('s_title')]),
      h('p', { class: 's-desc' }, [t('s_desc').replace('{n}', totalPapers())])
    ]));
    view.appendChild(h('div', { class: 's-box' }, [ta, h('button', { class: 's-go', onclick: go }, [t('s_go')])]));
    view.appendChild(h('div', { class: 's-row' }, [modeSeg,
      h('div', { class: 'chips' }, [h('span', { class: 's-lbl' }, [t('s_examples')])].concat(examples.map(function (x) {
        return h('button', { class: 'chip', onclick: function () { ta.value = x; go(); } }, [x]);
      })))
    ]));
    if (SX.mode === 'sem') view.appendChild(h('div', { class: 'prog-note' }, [t('s_sem_note') + (hasHangul ? ' ' + t('s_ko_note') : '')]));
    view.appendChild(h('div', { class: 'chips s-filters' }, (locChips.length ? locChips.concat([h('span', { class: 's-sep' })]) : []).concat(kindChips)));
    view.appendChild(h('div', { class: 's-status' }));
    view.appendChild(h('div', { class: 's-results' }));
    main.appendChild(view);
    if (SX.q && !SX.results) runSearch(view);
    else if (SX.results) drawResults(view);
    setTimeout(function () { if (!SX.q) ta.focus(); }, 0);
  }

  // ---------------- insights tab ----------------
  var INS = null;
  var AREA_KO = { LLMs: 'LLM', computer_vision: '컴퓨터 비전', theory: '이론', RL: '강화학습', deep_learning: '딥러닝',
    sociotechnical_ai: '사회기술적 AI', general_ml: '일반 ML', probabilistic_methods: '확률적 방법', ai_4_physical_sciences: '물리과학용 AI',
    ai_4_health: '헬스케어 AI', optimization: '최적화', robotics: '로보틱스', neuroscience: '신경과학', generalization: '일반화',
    AI_network_science: '네트워크 과학', data_centric_ai: '데이터 중심 AI', sysml_infrastructure: '시스템·인프라', ai_4_social_sciences: '사회과학용 AI',
    other: '기타', human_interaction: '인간-AI 상호작용', ai_4_creatives: '창작용 AI', ai_4_sustainability: '지속가능성 AI' };
  var AREA_EN = { LLMs: 'LLMs', computer_vision: 'Computer vision', RL: 'Reinforcement learning', AI_network_science: 'Network science',
    sysml_infrastructure: 'Systems & infra', ai_4_physical_sciences: 'AI for physical sciences', ai_4_health: 'AI for health',
    ai_4_social_sciences: 'AI for social sciences', ai_4_creatives: 'AI for creatives', ai_4_sustainability: 'AI for sustainability',
    sociotechnical_ai: 'Sociotechnical AI', general_ml: 'General ML', data_centric_ai: 'Data-centric AI', human_interaction: 'Human-AI interaction' };
  function areaName(a) {
    if (state.lang === 'ko' && AREA_KO[a]) return AREA_KO[a];
    if (AREA_EN[a]) return AREA_EN[a];
    var x = a.replace(/_/g, ' '); return x.charAt(0).toUpperCase() + x.slice(1);
  }
  function barRow(label, val, max, right, cls) {
    return h('div', { class: 'instbar ib-static' }, [
      h('span', { class: 'ib-name', title: label }, [label]),
      h('span', { class: 'ib-bar' }, [h('i', { class: cls || '', style: 'width:' + Math.max(3, Math.round(val / max * 100)) + '%' })]),
      h('span', { class: 'ib-n' }, [right])
    ]);
  }
  function insSec(title, desc, kids) {
    return h('section', { class: 'is-sec' }, [h('h3', null, [title]), desc ? h('p', { class: 's-desc' }, [desc]) : null].concat(kids));
  }
  function histEl(hist, bins) {
    var mx = Math.max.apply(null, hist);
    return h('div', { class: 'is-hist' }, hist.map(function (c, i) {
      return h('div', { class: 'is-hcol', title: bins[i] + '–' + bins[i + 1] + ': ' + c }, [
        h('span', { class: 'is-hn' }, [c ? c.toLocaleString() : '']),
        h('i', { style: 'height:' + (c ? Math.max(2, Math.round(c / mx * 100)) : 0) + '%' }),
        h('span', { class: 'is-hl' }, [String(bins[i])])
      ]);
    }));
  }
  function insPaperList(items, ctxFn) {
    var box = h('div', { class: 'is-list' }, [h('div', { class: 'prog-note' }, [t('i_loading')])]);
    var lim = 10;
    loadIndex().then(function (idx) {
      var byId = {}, byTitle = {};
      idx.rows.forEach(function (r) { byId[r[0]] = r; if (!r[7] && r[2]) byTitle[r[2].toLowerCase()] = r; });  // same paper can carry another venue's id
      function draw() {
        box.innerHTML = '';
        items.slice(0, lim).forEach(function (x) {
          var r = byId[x.id] || byTitle[x.t]; if (!r) return;
          var hit = EV_INDEX[r[1]];
          var p = { id: r[0], en: r[2], ko: r[3], authors: r[4], inst: r[5], tag: r[6], rv: x.avg };
          box.appendChild(renderPaperItem(p, { sid: r[1], ref: hit ? papersRef(hit.ev) : null,
            ctx: ctxFn(x) + (hit ? ' · ' + hitCtx(r) : '') }));
        });
        if (items.length > lim) box.appendChild(h('button', { class: 'load-all', onclick: function () { lim += 10; draw(); } },
          [t('i_more') + ' (' + lim + ' / ' + items.length + ')']));
      }
      draw();
    });
    return box;
  }
  function renderInsightsView(main) {
    var view = h('div', { class: 'sv is-view' });
    main.appendChild(view);
    if (!INS) {
      view.appendChild(h('div', { class: 'prog-note' }, [t('i_loading')]));
      fetch('data/insights.json').then(function (r) { return r.json(); }).then(function (d) {
        INS = d; main.innerHTML = ''; renderInsightsView(main);
      }).catch(function () { view.innerHTML = ''; view.appendChild(h('div', { class: 'empty' }, ['—'])); });
      return;
    }
    var d = INS, ko = state.lang === 'ko';
    var ratingsTxt = function (x) { return '★ ' + x.r.join(' / ') + ' (σ ' + x.std.toFixed(2) + ')'; };
    view.appendChild(h('div', { class: 's-head' }, [
      h('h2', null, [t('i_title')]),
      h('p', { class: 's-desc' }, [t('i_desc').replace('{n}', d.n.toLocaleString()).replace('{m}', d.n_poster_sum.toLocaleString())])
    ]));
    var secs = [['dist', t('i_dist')], ['areas', t('i_areas')], ['contro', t('i_contro')], ['top', t('i_top')], ['under', t('i_under')], ['inst', t('i_inst')], ['ds', t('i_ds')]];
    view.appendChild(h('div', { class: 'chips is-nav' }, secs.map(function (s) {
      return h('button', { class: 'chip', onclick: function () { var el = document.getElementById('is-' + s[0]); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, [s[1]]);
    })));
    // distribution + kinds
    var kinds = ['oral', 'spot', 'poster'];
    var kindCards = h('div', { class: 'is-cards' }, kinds.map(function (k) {
      var v = d.kinds[k];
      return h('div', { class: 'is-card' }, [
        h('div', { class: 'is-k' }, [t('k_' + k)]),
        h('div', { class: 'is-big' }, [v.mean.toFixed(2)]),
        h('div', { class: 'is-small' }, [v.n.toLocaleString() + t('i_papers') + ' · ' + t('i_med') + ' ' + v.med + ' · ' + t('i_conf') + ' ' + v.conf])
      ]);
    }));
    var subs = ['quality', 'clarity', 'significance', 'originality'];
    var subTbl = h('table', { class: 'is-tbl' }, [
      h('thead', null, [h('tr', null, [h('th')].concat(kinds.map(function (k) { return h('th', null, [t('k_' + k)]); })))]),
      h('tbody', null, subs.map(function (s) {
        return h('tr', null, [h('td', null, [t('sub_' + s)])].concat(kinds.map(function (k) { var v = d.kinds[k].sub[s]; return h('td', null, [v == null ? '–' : v.toFixed(2)]); })));
      }))
    ]);
    var dist = insSec(t('i_dist'), t('i_mean') + ' ' + d.all.mean + ' · ' + t('i_med') + ' ' + d.all.med + ' · ' +
      t('i_rev').replace('{n}', d.rev.n.toLocaleString()).replace('{p}', Math.round(d.rev.n / d.n * 100)),
      [histEl(d.all.hist, d.bins), h('h4', null, [t('i_kinds')]), kindCards, h('h4', null, [t('i_sub')]), subTbl]);
    dist.id = 'is-dist'; view.appendChild(dist);
    // areas
    var amax = d.areas.reduce(function (m, a) { return Math.max(m, a.n); }, 0);
    var areaSort = localStorage.getItem('nips_isort') || 'n';
    var areaBox = h('div');
    function drawAreas() {
      areaBox.innerHTML = '';
      var list = d.areas.slice().sort(function (a, b) {
        return areaSort === 'mean' ? b.mean - a.mean : areaSort === 'hi' ? b.hi / b.n - a.hi / a.n : b.n - a.n;
      });
      areaBox.appendChild(h('div', { class: 'seg is-seg' }, [['n', t('i_papers')], ['mean', t('i_mean')], ['hi', t('i_hi') + ' %']].map(function (o) {
        return h('button', { class: areaSort === o[0] ? 'on' : '', onclick: function () { areaSort = o[0]; try { localStorage.setItem('nips_isort', o[0]); } catch (e) {} drawAreas(); } }, [o[1]]);
      })));
      areaBox.appendChild(h('table', { class: 'is-tbl is-areas' }, [
        h('thead', null, [h('tr', null, [h('th', null, ['']), h('th', null, [t('i_papers')]), h('th', null, [t('i_mean')]), h('th', null, [t('i_hi')]), h('th', null, [t('i_std')])])]),
        h('tbody', null, list.map(function (a) {
          return h('tr', null, [
            h('td', null, [h('div', { class: 'is-aname' }, [areaName(a.a)]), h('span', { class: 'ib-bar is-abar' }, [h('i', { style: 'width:' + Math.max(3, Math.round(a.n / amax * 100)) + '%' })])]),
            h('td', null, [a.n.toLocaleString()]), h('td', null, [a.mean.toFixed(2)]),
            h('td', null, [a.hi + ' (' + (a.hi / a.n * 100).toFixed(1) + '%)']), h('td', null, [a.std.toFixed(2)])
          ]);
        }))
      ]));
    }
    drawAreas();
    var areas = insSec(t('i_areas'), null, [areaBox]); areas.id = 'is-areas'; view.appendChild(areas);
    var c1 = insSec(t('i_contro'), t('i_contro_d'), [insPaperList(d.contro, ratingsTxt)]); c1.id = 'is-contro'; view.appendChild(c1);
    var c2 = insSec(t('i_top'), null, [insPaperList(d.top, ratingsTxt)]); c2.id = 'is-top'; view.appendChild(c2);
    var c3 = insSec(t('i_under'), t('i_under_d'), [insPaperList(d.under, function (x) { return t('k_' + x.k) + ' · ' + ratingsTxt(x); })]); c3.id = 'is-under'; view.appendChild(c3);
    var imax = d.inst.reduce(function (m, a) { return Math.max(m, a.n); }, 0);
    var inst = insSec(t('i_inst'), null, [h('div', { class: 'instbars' }, d.inst.map(function (x) {
      return barRow(x.name, x.n, imax, x.n + ' · ★' + x.mean.toFixed(2) + ' · ' + x.hi);
    })), h('div', { class: 'prog-note' }, [(ko ? '숫자: 논문 수 · 평균 점수 · 오럴+스포트라이트 수' : 'papers · mean score · orals+spotlights')])]);
    inst.id = 'is-inst'; view.appendChild(inst);
    var dmax = d.datasets.length ? d.datasets[0].n : 1;
    var ds = insSec(t('i_ds'), null, [h('div', { class: 'instbars' }, d.datasets.map(function (x) {
      return h('button', { class: 'instbar', onclick: function () { SX.q = x.name; SX.mode = 'kw'; SX.results = null; setView('search'); } }, [
        h('span', { class: 'ib-name' }, [x.name]), h('span', { class: 'ib-bar' }, [h('i', { style: 'width:' + Math.max(3, Math.round(x.n / dmax * 100)) + '%' })]), h('span', { class: 'ib-n' }, [String(x.n)])
      ]);
    }))]);
    ds.id = 'is-ds'; view.appendChild(ds);
    view.appendChild(h('div', { class: 'prog-note' }, [t('i_note')]));
  }

  // ---------------- venue map tab ----------------
  // Simplified floor plans redrawn from ICC Sydney's public per-level plans (iccsydney.com.au floor-plans page).
  // Frame: left = south (TikTok), right = north (Convention / Cockle Bay); top = Darling Drive, bottom = Tumbalong / harbour side.
  var PLAN = {
    vb: [20, 195, 1275, 535],
    levels: ['6', '5', '4', '3', '2', '1', 'G'],
    has: { '6': 'T', '5': 'EC', '4': 'TEC', '3': 'TEC', '2': 'TEC', '1': 'EC', 'G': 'TEC' },
    foot: {
      T: '32,472 246,456 266,700 46,716',
      E: '320,282 820,282 820,602 320,602',
      C: '838,262 1040,262 1040,208 1264,208 1264,340 1284,360 1284,548 1076,574 1060,522 838,522'
    },
    // id: [level, x, y, w, h, label]
    rooms: {
      H4: ['1', 322, 285, 136, 235, 'Hall 4'], H3: ['1', 460, 285, 132, 235, 'Hall 3'], H2: ['1', 594, 285, 110, 235, 'Hall 2'], H1: ['1', 706, 285, 112, 235, 'Hall 1'],
      E2C: ['2', 322, 532, 496, 68, 'Exhibition L2 Concourse'],
      REG4: ['2', 386, 538, 50, 20, 'Desk 4'], REG3: ['2', 498, 538, 50, 20, 'Desk 3'], REG2: ['2', 611, 538, 50, 20, 'Desk 2'], REG1: ['2', 723, 538, 50, 20, 'Desk 1'],
      TIK: ['2', 60, 484, 190, 172, 'TikTok Theatre'],
      PYR: ['2', 845, 266, 100, 70, 'Pyrmont Theatre'], DHT: ['2', 1085, 214, 118, 126, 'Darling Harbour Theatre'],
      'C2.1': ['2', 880, 342, 26, 17, 'C2.1'], 'C2.2': ['2', 880, 362, 26, 17, 'C2.2'], 'C2.3': ['2', 890, 386, 26, 17, 'C2.3'],
      'C2.4': ['2', 920, 380, 26, 17, 'C2.4'], 'C2.5': ['2', 950, 374, 26, 17, 'C2.5'], 'C2.6': ['2', 980, 368, 26, 17, 'C2.6'],
      PK2: ['2', 884, 452, 50, 56, 'Parkside 2'], PK1: ['2', 936, 440, 96, 62, 'Parkside 1'], GAL: ['2', 1056, 384, 160, 106, 'The Gallery'],
      'E3.7': ['3', 402, 532, 42, 20, 'E3.7'], 'E3.8': ['3', 524, 532, 40, 20, 'E3.8'], 'E3.9': ['3', 620, 532, 42, 20, 'E3.9'], 'E3.10': ['3', 734, 532, 44, 20, 'E3.10'],
      'E3.6': ['3', 486, 568, 26, 34, 'E3.6'], 'E3.5': ['3', 514, 568, 26, 34, 'E3.5'], 'E3.4': ['3', 620, 568, 26, 34, 'E3.4'], 'E3.3': ['3', 648, 568, 26, 34, 'E3.3'],
      'E3.2': ['3', 752, 568, 26, 34, 'E3.2'], 'E3.1': ['3', 780, 568, 26, 34, 'E3.1'],
      'C3.1': ['3', 1168, 368, 40, 22, 'C3.1'], 'C3.6': ['3', 1060, 404, 44, 26, 'C3.6'], 'C3.5': ['3', 1066, 433, 42, 20, 'C3.5'], 'C3.4': ['3', 1072, 456, 42, 20, 'C3.4'],
      'C3.3': ['3', 1080, 479, 48, 26, 'C3.3'], 'C3.2': ['3', 1140, 462, 34, 24, 'C3.2'], CB1: ['3', 1166, 396, 78, 38, 'Cockle Bay 1'], CB2: ['3', 1176, 438, 78, 40, 'Cockle Bay 2'],
      EVD: ['4', 322, 305, 156, 255, 'Event Deck'], H7: ['4', 482, 285, 110, 235, 'Hall 7'], H6: ['4', 594, 285, 110, 235, 'Hall 6'], H5: ['4', 706, 285, 112, 235, 'Hall 5'],
      'C4.1': ['4', 1118, 384, 54, 24, 'C4.1'], 'C4.2': ['4', 1174, 374, 28, 20, 'C4.2'], 'C4.3': ['4', 1204, 368, 28, 20, 'C4.3'], 'C4.4': ['4', 1180, 398, 54, 26, 'C4.4'],
      'C4.5': ['4', 1190, 428, 54, 32, 'C4.5'], 'C4.6': ['4', 1160, 464, 30, 20, 'C4.6'], 'C4.7': ['4', 1128, 468, 30, 20, 'C4.7'], 'C4.8': ['4', 1082, 482, 44, 26, 'C4.8'],
      'C4.9': ['4', 1076, 460, 40, 19, 'C4.9'], 'C4.10': ['4', 1070, 438, 40, 19, 'C4.10'], 'C4.11': ['4', 1060, 408, 46, 27, 'C4.11'],
      'E5.7': ['5', 540, 536, 38, 19, 'E5.7'], 'E5.8': ['5', 612, 536, 38, 19, 'E5.8'], 'E5.9': ['5', 658, 536, 38, 19, 'E5.9'], 'E5.10': ['5', 732, 536, 42, 19, 'E5.10'],
      'E5.6': ['5', 508, 568, 28, 30, 'E5.6'], 'E5.5': ['5', 576, 568, 26, 34, 'E5.5'], 'E5.4': ['5', 604, 568, 26, 34, 'E5.4'], 'E5.3': ['5', 690, 568, 26, 34, 'E5.3'],
      'E5.2': ['5', 718, 568, 26, 34, 'E5.2'], 'E5.1': ['5', 782, 568, 28, 30, 'E5.1'],
      GB: ['5', 1060, 380, 180, 120, 'Grand Ballroom'],
      ENT: ['G', 1054, 290, 92, 78, 'Registration']
    },
    // non-clickable context: [x, y, w, h, kind, label]  kind: foyer | circ | terr | np (not public) | water | park | road
    areas: {
      'G': [[20, 197, 1275, 30, 'road', 'Darling Drive  ·  Light Rail'], [1090, 566, 205, 164, 'water', 'Cockle Bay'], [300, 640, 330, 90, 'park', 'Tumbalong Park'],
            [640, 650, 190, 80, 'park', 'Playground'], [300, 608, 560, 20, 'road', 'Tumbalong Boulevard'], [322, 300, 496, 280, 'np', 'Car Park 1 (Exhibition above)'],
            [996, 290, 54, 56, 'np', 'Speaker Prep'], [1150, 296, 70, 42, 'foyer', 'Cloak · Café'], [950, 300, 40, 22, 'foyer', 'Quiet'], [1150, 342, 70, 26, 'foyer', 'Medical'],
            [822, 396, 118, 22, 'foyer', 'Retail / Food'], [500, 584, 120, 16, 'foyer', 'Retail / Food'], [70, 662, 150, 30, 'foyer', 'Retail / Food'], [1196, 224, 90, 50, 'np', 'Sofitel']],
      '1': [[322, 522, 496, 56, 'circ', 'Hall entrances  (↑ up to the L2 concourse)'], [322, 580, 496, 22, 'np', 'Loading dock'], [840, 268, 66, 68, 'foyer', 'Pyrmont Th. (lower)'],
            [1128, 362, 52, 70, 'np', 'Business Suite 1']],
      '2': [[310, 602, 545, 24, 'terr', 'Exhibition Terrace (outdoor)'], [264, 584, 58, 16, 'circ', 'Bridge'], [946, 278, 62, 58, 'foyer', 'Pyrmont Foyer'], [1010, 214, 72, 118, 'np', 'Dressing rooms'],
            [1206, 214, 54, 126, 'foyer', 'DHT Foyer'], [1034, 398, 20, 74, 'foyer', ''], [850, 452, 32, 56, 'foyer', ''], [1070, 494, 122, 30, 'foyer', 'South East Foyer'],
            [1220, 420, 40, 60, 'foyer', 'NE Foyer'], [1220, 384, 40, 30, 'foyer', 'Gallery Foyer'], [912, 406, 112, 28, 'foyer', 'C2 Meeting Rooms Foyer'],
            [1262, 362, 20, 186, 'terr', ''], [60, 660, 190, 36, 'foyer', 'Main Foyer · Doors 1–4']],
      '3': [[322, 556, 496, 10, 'circ', ''], [322, 522, 496, 8, 'circ', ''], [448, 532, 22, 20, 'np', 'BS3'], [264, 576, 62, 14, 'circ', 'Bridge'], [1206, 214, 54, 126, 'foyer', 'DHT Foyer'],
            [1092, 508, 110, 32, 'foyer', 'South East Foyer'], [1228, 482, 50, 30, 'foyer', 'North East Foyer'], [1250, 396, 26, 82, 'foyer', 'CBR Foyer'], [150, 660, 96, 34, 'foyer', 'Function Room TR3.1']],
      '4': [[330, 564, 112, 34, 'foyer', 'House of Pickle Lounge'], [482, 548, 336, 24, 'circ', 'Registration · Foyer'], [482, 574, 336, 26, 'circ', ''], [444, 200, 22, 82, 'circ', ''],
            [1206, 214, 54, 126, 'foyer', 'DHT Foyer'], [1100, 512, 100, 30, 'foyer', 'South East Foyer'], [1236, 464, 44, 34, 'foyer', 'NE Foyer'], [60, 660, 108, 34, 'foyer', 'Mid Foyer'],
            [170, 660, 80, 34, 'foyer', 'Function TR4.1']],
      '5': [[482, 556, 336, 10, 'circ', ''], [540, 604, 180, 12, 'terr', 'Terrace'], [1046, 366, 214, 152, 'foyer', ''], [1206, 214, 54, 126, 'np', '']],
      '6': [[60, 660, 190, 36, 'foyer', 'Upper Foyer · Doors 11–16']]
    },
    wc: { '1': [[440, 562], [552, 562], [665, 562], [777, 562]], '2': [[440, 574], [552, 574], [665, 574], [777, 574], [1078, 362], [1226, 506], [1000, 346]],
          '3': [[380, 542], [600, 542], [705, 542], [1082, 372], [1222, 512]], '4': [[545, 586], [690, 586], [1090, 376], [1228, 508]], '5': [[600, 548], [770, 548], [1110, 526]],
          'G': [[1130, 372]], '6': [] },
    lift: { 'G': [[1165, 524], [440, 430], [688, 430], [720, 500]], '1': [[1165, 524], [428, 572], [653, 572]], '2': [[1165, 524], [428, 596], [653, 596], [90, 676]],
            '3': [[1165, 524], [400, 592], [690, 592]], '4': [[1165, 524], [500, 590], [800, 590]], '5': [[1165, 524], [520, 590], [800, 590]], '6': [[90, 676]] },
    focus: { all: [20, 195, 1275, 535], T: [20, 440, 270, 290], E: [300, 262, 566, 372], C: [826, 196, 470, 392] },
    pdf: { 'G': 'https://iccsydney.com.au/ICC-Sydney-Ground-Level-Floorplan', '1': 'https://iccsydney.com.au/ICC-Sydney-Level-One-Floorplan', '2': 'https://iccsydney.com.au/ICC-Sydney-Level-Two-Floorplan',
           '3': 'https://iccsydney.com.au/ICC-Sydney-Level-Three-Floorplan', '4': 'https://iccsydney.com.au/ICC-Sydney-Level-Four-Floorplan',
           '5': 'https://iccsydney.com.au/ICC-Sydney-Level-Five-Six-Floorplan', '6': 'https://iccsydney.com.au/ICC-Sydney-Level-Five-Six-Floorplan' },
    roomFac: { 'E3.7': '🧳', 'E3.2': '🕌', 'E3.3': '🕌', 'E3.4': '🤫', 'E5.1': '🤫', REG2: '🪪', REG4: '🖼', ENT: '🪪' },
    // loose markers: [x, y, text]
    marks: {
      'G': [[970, 334, '🤫'], [1040, 380, '🧳'], [1228, 360, '🩹'], [945, 416, '▶'], [850, 466, '▶'], [272, 522, '▶']],
      '2': [[866, 474, '☕']], '1': [[650, 302, '☕'], [760, 302, '☕']], '4': [[650, 302, '🏢']]
    },
    texts: {
      'G': [[1082, 284, 'Ceremonial Entrance ▼'], [945, 432, 'Convention entry'], [850, 482, 'Exhibition entry (⇅ up to L2)'], [272, 538, 'Exhibition entry (⇅ L2)'], [150, 242, '🚈 Exhibition Centre stop'],
            [1150, 242, '🚈 Convention stop'], [1236, 290, 'Iron Wharf Pl.'], [286, 440, 'Moriarty Walk'], [246, 392, 'GA entry ▶'], [720, 512, 'Lift · Harris St Link']],
      '2': [[978, 548, 'Pedestrian Concourse'], [570, 400, 'open to Halls 1–4 below'], [470, 632, '⇅ up to Event Deck'], [411, 528, '↓ Hall 4'], [523, 528, '↓ Hall 3'], [636, 528, '↓ Hall 2'], [748, 528, '↓ Hall 1'], [866, 494, 'Pre-function']],
      '3': [[570, 400, 'open to Halls 1–4 below'], [1144, 280, 'Darling Harbour Theatre'], [1144, 292, '(upper seating)'], [700, 546, 'E3.2 · E3.3 = prayer rooms']],
      '4': [[1144, 280, 'Darling Harbour Theatre'], [1144, 292, '(upper seating)'], [455, 192, 'Footbridge → Light Rail'], [400, 470, '(open-air)']],
      '5': [[570, 400, 'open to Halls 5–7 below'], [1144, 280, 'Darling Harbour Theatre'], [1150, 494, 'B1  ·  B2  ·  B3'], [1150, 376, 'Grand Ballroom Foyer']],
      '6': [], '1': [[570, 596, ' ']]
    },
    // escalator / stair banks (approximate): [x, y]
    esc: {
      'G': [[1135, 518], [180, 698], [850, 448]], '1': [[405, 548], [517, 548], [630, 548], [742, 548], [1135, 518]],
      '2': [[405, 588], [517, 588], [630, 588], [742, 588], [1180, 512], [1236, 262], [940, 560], [258, 628], [180, 698]],
      '3': [[380, 590], [545, 590], [715, 590], [1135, 518], [1236, 262]], '4': [[465, 548], [630, 590], [742, 590], [1135, 518], [1236, 262], [180, 698]],
      '5': [[545, 590], [765, 590], [1135, 518]], '6': [[180, 698]]
    }
  };
  // neurips.cc room string -> plan room ids
  function roomIds(room) {
    if (!placeOf(room)) return [];
    var r = room.toLowerCase(), m, out = [];
    if (r.indexOf('tiktok') >= 0) return ['TIK'];
    if (/^hall\s*1\s*-\s*4/.test(r)) return ['H1', 'H2', 'H3', 'H4'];
    if ((m = r.match(/^hall\s*([1-7])/))) return ['H' + m[1]];
    if (r.indexOf('exhibition centre level 2') >= 0) return ['E2C'];
    if (r.indexOf('grand ballroom') === 0) return ['GB'];
    if (r.indexOf('parkside') >= 0) return [/2/.test(r) ? 'PK2' : 'PK1'];
    if (r.indexOf('cockle bay') >= 0) return [/2/.test(r) ? 'CB2' : 'CB1'];
    if (r.indexOf('pyrmont') >= 0) return ['PYR'];
    if (r.indexOf('darling harbour theatre') >= 0) return ['DHT'];
    if (r.indexOf('gallery') >= 0) return ['GAL'];
    if (r.indexOf('icc main entrance') >= 0) return ['ENT'];
    var re = /([ce])([2345])\.?(\d{1,2})(?!\d)/g;
    while ((m = re.exec(r))) { var id = m[1].toUpperCase() + m[2] + '.' + m[3]; if (PLAN.rooms[id]) out.push(id); }
    return out;
  }
  var MAPX = { day: null, sel: null, mode: 'place', lv: '3d', zoom: 1, focus: 'all' };
  function bldOf(id) { return id === 'TIK' ? 'T' : (/^(H\d|E|REG|EVD)/.test(id) ? 'E' : 'C'); }
  function openMap(room, dayKey, mode) {
    var ids = room ? roomIds(room) : [];
    MAPX.sel = ids[0] || null;
    if (MAPX.sel) { MAPX.lv = PLAN.rooms[MAPX.sel][0]; MAPX.zoom = 1; MAPX.focus = bldOf(MAPX.sel); } else if (mode === 'route') MAPX.lv = '3d';
    if (dayKey) MAPX.day = dayKey;
    MAPX.mode = mode || 'place';
    setView('map');
  }
  function lvName(lv) { return lv === 'G' ? 'G' : 'L' + lv; }
  // SVG markup for one level. st: {sel, n:{id:count}, live:{id:1}, wish:{id:1}, step:{id:[n]}, route:bool, mini:bool}
  function planSvg(lv, st) {
    var vb = (!st.mini && PLAN.focus[st.focus]) || PLAN.vb, o = [], has = PLAN.has[lv] || '';
    o.push('<svg class="pl-svg' + (st.mini ? ' mini' : '') + '" viewBox="' + vb.join(' ') + '" xmlns="http://www.w3.org/2000/svg" role="img">');
    ['T', 'E', 'C'].forEach(function (b) {
      o.push('<polygon class="pl-foot pl-b' + b + (has.indexOf(b) < 0 ? ' off' : '') + '" points="' + PLAN.foot[b] + '"/>');
    });
    if (lv === '2') o.push('<polyline class="pl-conc" points="258,600 322,592 820,584 900,560 1062,520 1270,486"/>');
    if (!st.mini) (PLAN.areas[lv] || []).forEach(function (a) {
      o.push('<rect class="pl-area pl-a-' + a[4] + '" x="' + a[0] + '" y="' + a[1] + '" width="' + a[2] + '" height="' + a[3] + '" rx="3"/>');
      if (a[5]) {
        var afs = a[2] >= 300 ? 10 : (a[2] >= 100 ? 8 : 6.4);
        o.push('<text class="pl-at" x="' + (a[0] + a[2] / 2) + '" y="' + (a[1] + a[3] / 2 + afs * 0.35) + '" font-size="' + afs + '" text-anchor="middle">' + a[5] + '</text>');
      }
    });
    if (lv !== '2' && has.indexOf('T') >= 0) o.push('<rect class="pl-room pl-bT inert" x="60" y="484" width="190" height="172" rx="6"/>' +
      (st.mini ? '' : '<text class="pl-at" x="155" y="574" font-size="9" text-anchor="middle">Theatre (seating)</text>'));
    if (lv === '3' || lv === '4' || lv === '5') o.push('<rect class="pl-room pl-bC inert" x="1085" y="214" width="118" height="126" rx="4"/>');
    Object.keys(PLAN.rooms).forEach(function (id) {
      var r = PLAN.rooms[id];
      if (r[0] !== lv) return;
      var b = id === 'TIK' ? 'T' : (/^(H\d|E|REG|EVD)/.test(id) ? 'E' : 'C');
      var cls = 'pl-room pl-b' + b + (st.sel === id ? ' sel' : '') + (st.live[id] ? ' live' : '') + (st.n[id] ? ' has' : '') +
        (st.route && !st.step[id] ? ' dim' : '') + (id === 'E2C' ? ' band' : '');
      o.push('<g class="pl-g" data-room="' + id + '"><rect class="' + cls + '" x="' + r[1] + '" y="' + r[2] + '" width="' + r[3] + '" height="' + r[4] + '" rx="3"/>');
      var cx = r[1] + r[3] / 2, cy = r[2] + r[4] / 2;
      if (!st.mini && id !== 'E2C') {
        var big = r[3] >= 90, fs = big ? 15 : (r[3] >= 44 ? 9.5 : 7.6);
        var label = r[5] + (PLAN.roomFac[id] ? ' ' + PLAN.roomFac[id] : '');
        if (id === 'TIK' || id === 'DHT' || id === 'PYR' || id === 'GAL' || id === 'ENT') fs = id === 'TIK' ? 13 : 9.5;
        o.push('<text class="pl-t" x="' + cx + '" y="' + (cy + fs * 0.35) + '" font-size="' + fs + '" text-anchor="middle">' + label + '</text>');
        if (st.wish[id] && !st.route) o.push('<text class="pl-star" x="' + (r[1] + r[3] - 2) + '" y="' + (r[2] + 9) + '" font-size="9" text-anchor="end">⭐</text>');
      }
      if (st.step[id]) {
        var rad = st.mini ? 26 : 11;
        o.push('<circle class="pl-step" cx="' + cx + '" cy="' + (st.mini ? cy : r[2] + 2) + '" r="' + rad + '"/><text class="pl-stept" x="' + cx + '" y="' + ((st.mini ? cy : r[2] + 2) + rad * 0.36) +
          '" font-size="' + (rad * 1.05) + '" text-anchor="middle">' + st.step[id].join(',') + '</text>');
      }
      o.push('</g>');
    });
    if (!st.mini) {
      (PLAN.esc[lv] || []).forEach(function (e) { o.push('<text class="pl-esc" x="' + e[0] + '" y="' + e[1] + '" font-size="13" text-anchor="middle">⇅</text>'); });
      (PLAN.wc[lv] || []).forEach(function (e) { o.push('<text class="pl-wc" x="' + e[0] + '" y="' + e[1] + '" font-size="6.5" text-anchor="middle">WC</text>'); });
      (PLAN.lift[lv] || []).forEach(function (e) { o.push('<rect class="pl-lift" x="' + (e[0] - 5) + '" y="' + (e[1] - 5) + '" width="10" height="10" rx="2"/><text class="pl-liftt" x="' + e[0] + '" y="' + (e[1] + 2.6) + '" font-size="7" text-anchor="middle">L</text>'); });
      (PLAN.marks[lv] || []).forEach(function (m) { o.push('<text class="pl-mark" x="' + m[0] + '" y="' + m[1] + '" font-size="13" text-anchor="middle">' + m[2] + '</text>'); });
      (PLAN.texts[lv] || []).forEach(function (m) { o.push('<text class="pl-note" x="' + m[0] + '" y="' + m[1] + '" font-size="9" text-anchor="middle">' + m[2] + '</text>'); });
      [['T', 150, 462, 'TikTok'], ['E', 570, 274, 'Exhibition Centre'], ['C', 940, 254, 'Convention Centre']].forEach(function (b) {
        o.push('<text class="pl-bname pl-n' + b[0] + '" x="' + b[1] + '" y="' + b[2] + '" font-size="12" text-anchor="middle">' + b[3] + '</text>');
      });
    }
    o.push('</svg>');
    return o.join('');
  }
  // ---------------- daily brief ----------------
  var BRF = { day: null };
  function hm2m(s) { var p = (s || '').split(':'); return p.length === 2 ? (+p[0]) * 60 + (+p[1]) : -1; }
  function durLabel(m) {
    var hh = Math.floor(m / 60), mm = m % 60;
    if (state.lang === 'ko') return (hh ? hh + '시간' : '') + (mm ? (hh ? ' ' : '') + mm + '분' : (hh ? '' : '0분'));
    return (hh ? hh + ' h' : '') + (mm ? (hh ? ' ' : '') + mm + ' min' : (hh ? '' : '0 min'));
  }
  // tomorrow at this venue, or the next day that still lies ahead
  function briefDefaultDay() {
    var days = locDays(state.loc);
    if (!days.length) return '';
    var now = nowInLoc(state.loc);
    for (var i = 0; i < days.length; i++) {
      if (days[i].date === now.date) return (days[i + 1] || days[i]).day;
      if (days[i].date > now.date) return days[i].day;
    }
    return days[days.length - 1].day;
  }
  function renderBriefView(main) {
    var view = h('div', { class: 'sv bf-view' });
    main.appendChild(view);
    var days = locDays(state.loc);
    if (!days.length) { view.appendChild(h('div', { class: 'empty' }, [t('b_none')])); return; }
    if (!days.some(function (d) { return d.day === BRF.day; })) BRF.day = briefDefaultDay();
    var day = days.find(function (d) { return d.day === BRF.day; }) || days[0];
    var now = nowInLoc(state.loc);
    var todayIdx = days.findIndex(function (d) { return d.date === now.date; });
    function redraw() { var y = window.scrollY; main.innerHTML = ''; renderBriefView(main); window.scrollTo(0, y); }

    // ---- day picker
    view.appendChild(h('div', { class: 'chips bf-days' }, days.map(function (d, i) {
      var mark = todayIdx >= 0 && i === todayIdx ? t('b_today') : (todayIdx >= 0 && i === todayIdx + 1 ? t('b_tomorrow') : '');
      return h('button', {
        class: 'chip' + (d.day === day.day ? ' on' : ''),
        onclick: function () { if (BRF.day !== d.day) { BRF.day = d.day; redraw(); window.scrollTo(0, 0); } }
      }, [loc(d.label) + (mark ? ' · ' + mark : '')]);
    })));

    var items = wishDayItems(day);
    var nPapers = items.reduce(function (a, it) { return a + it.papers.length; }, 0);
    var timed = items.filter(function (it) { return it.ev.start; });
    var lastEnd = '';
    timed.forEach(function (it) { if (it.ev.end && !it.ev.endNextDay && it.ev.end > lastEnd) lastEnd = it.ev.end; });
    var nNotes = items.reduce(function (a, it) {
      return a + (getNote('e', it.ev.id) ? 1 : 0) + it.papers.filter(function (w) { return getNote('p', w.id); }).length;
    }, 0);

    // ---- header + numbers
    view.appendChild(h('div', { class: 'bf-head' }, [
      h('h2', null, [loc(day.dateFull)]),
      h('div', { class: 'bf-sub' }, [
        (day.note ? loc(day.note) + ' · ' : '') + loc((LOCS[state.loc] || {}).name) + ' · ' + tzAbbr(state.loc)
      ]),
      h('div', { class: 'bf-stats' }, [
        ['⭐', String(items.length), t('b_sessions')],
        ['📄', String(nPapers), t('b_papers')],
        nNotes ? ['📝', String(nNotes), t('nt_notes')] : null,
        timed.length ? ['⏰', fmtT(timed[0].ev.start, day.loc), t('b_first')] : null,
        lastEnd ? ['🏁', fmtT(lastEnd, day.loc), t('b_last')] : null
      ].filter(Boolean).map(function (s) {
        return h('div', { class: 'bf-stat' }, [
          h('b', null, [s[0] + ' ' + s[1]]), h('span', null, [s[2]])
        ]);
      }))
    ]));

    // ---- actions
    function briefText() {
      var L = [loc(day.dateFull) + (day.note ? ' — ' + loc(day.note) : '')];
      items.forEach(function (it) {
        L.push('');
        L.push((fmtRange(it.ev, day.loc, '+1') || t('b_untimed')) + '  ' + loc(it.ev.title) +
          (it.ev.room ? '  @ ' + roomWithFloor(it.ev.room) : ''));
        if (getNote('e', it.ev.id)) L.push('   📝 ' + getNote('e', it.ev.id).replace(/\n/g, '\n      '));
        it.papers.slice().sort(function (a, b) { return (a.time || a.pos || '').localeCompare(b.time || b.pos || ''); })
          .forEach(function (w) {
            L.push('   · ' + (w.pos ? '[' + w.pos + '] ' : '') + (w.time ? w.time + ' ' : '') +
              ((state.lang === 'ko' && w.ko) ? w.ko : (w.en || '')));
            if (getNote('p', w.id)) L.push('      📝 ' + getNote('p', w.id).replace(/\n/g, '\n         '));
          });
      });
      return L.join('\n');
    }
    var copyBtn = h('button', { class: 'now-btn ghost', onclick: function () {
      var txt = briefText();
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () {
        copyBtn.textContent = t('b_copied');
        setTimeout(function () { copyBtn.textContent = t('b_copy'); }, 1600);
      }, function () { window.prompt(t('b_copy'), txt); });
    } }, [t('b_copy')]);
    view.appendChild(h('div', { class: 'bf-acts' }, [
      h('button', { class: 'now-btn', onclick: function () { window.print(); } }, [t('b_print')]),
      copyBtn,
      (state.loc === 'sydney' && items.length) ? h('button', { class: 'now-btn ghost', onclick: function () { openMap(null, day.day, 'route'); } }, [t('b_plan')]) : null
    ]));

    // ---- clashes
    var clash = [];
    for (var i = 0; i < items.length; i++) {
      for (var j = i + 1; j < items.length; j++) {
        var a = items[i].ev, b = items[j].ev;
        if (!a.start || !a.end || !b.start || !b.end || a.endNextDay || b.endNextDay) continue;
        if (hm2m(a.end) - hm2m(a.start) > 360 || hm2m(b.end) - hm2m(b.start) > 360) continue;  // all-day desks etc.
        if (hm2m(a.start) < hm2m(b.end) && hm2m(b.start) < hm2m(a.end)) clash.push([a, b]);
      }
    }
    if (clash.length) {
      view.appendChild(h('div', { class: 'bf-clash' }, [h('b', null, ['⚠️ ' + t('b_conflict')])].concat(
        clash.map(function (p) {
          return h('div', null, [fmtRange(p[0], day.loc, '') + ' ' + loc(p[0].title) + '  ↔  ' + fmtRange(p[1], day.loc, '') + ' ' + loc(p[1].title)]);
        })
      )));
    }

    // ---- my day
    if (!items.length) {
      view.appendChild(h('div', { class: 'empty' }, [
        t('b_nowish'), h('div', { class: 'bf-sub' }, [t('b_nowish_hint')])
      ]));
    }
    var prevRoom = null, prevEnd = -1, prevStart = null;
    items.forEach(function (it) {
      var e = it.ev;
      var concurrent = !!e.start && e.start === prevStart;   // same slot: a choice, not a walk
      if (e.start && prevEnd >= 0 && !concurrent) {
        var gap = hm2m(e.start) - prevEnd;
        if (gap >= 45) view.appendChild(h('div', { class: 'bf-gap' }, [t('b_gap').replace('{d}', durLabel(gap))]));
      }
      var mv = (state.loc === 'sydney' && !concurrent) ? moveHint(placeOf(prevRoom), placeOf(e.room)) : '';
      var papers = it.papers.slice().sort(function (a, b) { return (a.time || a.pos || '').localeCompare(b.time || b.pos || ''); });
      view.appendChild(h('div', { class: 'bf-item' }, [
        h('div', { class: 'bf-time' }, [fmtRange(e, day.loc, ' ⁺¹') || t('b_untimed')]),
        h('div', { class: 'bf-body' }, [
          h('div', { class: 'bf-ttl' }, [loc(e.title)]),
          h('div', { class: 'bf-meta' }, [loc(e.typeName) + (e.room ? ' · ' + roomWithFloor(e.room) : '')]),
          (e.posterLoc && e.posterLoc.length) ? h('div', { class: 'bf-meta' }, ['📍 ' + e.posterLoc.join(' / ')]) : null,
          mv ? h('div', { class: 'bf-move' }, ['🚶 ' + t('b_move') + ': ' + mv]) : null,
          getNote('e', e.id) ? h('div', { class: 'bf-note' }, ['📝 ' + getNote('e', e.id)]) : null,
          papers.length ? h('ul', { class: 'bf-papers' }, papers.map(function (w) {
            return h('li', null, [
              (w.pos || w.time) ? h('span', { class: 'bf-pos' }, [[w.time, w.pos].filter(Boolean).join(' · ')]) : null,
              h('span', null, [
                h('span', null, [(state.lang === 'ko' && w.ko) ? w.ko : (w.en || w.id)]),
                getNote('p', w.id) ? h('div', { class: 'bf-note' }, ['📝 ' + getNote('p', w.id)]) : null
              ])
            ]);
          })) : null,
          (state.loc === 'sydney' && e.room) ? h('button', {
            class: 'now-btn ghost bf-mapbtn', onclick: function () { openMap(e.room, day.day, 'place'); }
          }, [t('b_map')]) : null
        ])
      ]));
      if (e.room && !concurrent) prevRoom = e.room;
      if (e.start) prevStart = e.start;
      if (e.end && !e.endNextDay) prevEnd = Math.max(prevEnd, hm2m(e.end));
    });

    // ---- what else is on
    var KEY = { 'oral-session': 1, 'invited-talk': 1, 'poster-session': 1, award: 1, 'test-of-time': 1, 'town-hall': 1, 'creative-ai': 1 };
    var pinned = {};
    items.forEach(function (it) { pinned[it.ev.id] = 1; });
    var key = day.events.filter(function (e) { return KEY[e.type] && !pinned[e.id]; });
    if (key.length) {
      var box = h('div', { class: 'bf-key' }, [
        h('h3', null, [t('b_key')]),
        h('div', { class: 'bf-sub' }, [t('b_key_note')])
      ]);
      key.forEach(function (e) {
        box.appendChild(h('div', { class: 'bf-krow', onclick: function () { state.day = day.day; setView('schedule'); } }, [
          h('span', { class: 'bf-ktime' }, [fmtRange(e, day.loc, '') || '—']),
          h('span', { class: 'bf-kttl' }, [loc(e.title)]),
          h('span', { class: 'bf-kroom' }, [e.room ? roomWithFloor(e.room) : ''])
        ]));
      });
      view.appendChild(box);
    }
    view.appendChild(h('div', { class: 'bf-sub bf-foot' }, [t('b_hint')]));
  }

  function renderMapView(main) {
    var view = h('div', { class: 'sv vm-view' });
    main.appendChild(view);
    var days = locDays('sydney');
    if (!days.length) { view.appendChild(h('div', { class: 'empty' }, [t('m_only')])); return; }
    if (!days.some(function (d) { return d.day === MAPX.day; })) {
      var now0 = nowInLoc('sydney');
      var today = days.find(function (d) { return d.date === now0.date; });
      MAPX.day = (today || days.find(function (d) { return d.day === state.day; }) || days[0]).day;
    }
    var day = days.find(function (d) { return d.day === MAPX.day; });
    var now = nowInLoc('sydney'), isToday = now.date === day.date;
    function redraw(keepScroll) { var y = window.scrollY; main.innerHTML = ''; renderMapView(main); if (keepScroll) window.scrollTo(0, y); }
    function live(e) { return isToday && e.start && e.end && e.start <= now.hm && (e.endNextDay || e.end > now.hm); }

    var route = wishDayItems(day);
    var st = { sel: MAPX.sel, n: {}, live: {}, wish: {}, step: {}, route: MAPX.mode === 'route', mini: false, focus: MAPX.focus }, byRoom = {};
    day.events.forEach(function (e) {
      var pinned = wish.events[e.id] || route.some(function (it) { return it.ev.id === e.id; });
      roomIds(e.room).forEach(function (id) {
        (byRoom[id] = byRoom[id] || []).push(e);
        st.n[id] = (st.n[id] || 0) + 1;
        if (live(e)) st.live[id] = 1;
        if (pinned) st.wish[id] = 1;
      });
    });
    route.forEach(function (it, i) { var id = roomIds(it.ev.room)[0]; if (id) (st.step[id] = st.step[id] || []).push(i + 1); });
    function lvCount(lv, key) { return Object.keys(st[key]).filter(function (id) { return PLAN.rooms[id][0] === lv; }).length; }

    view.appendChild(h('div', { class: 's-head' }, [h('h2', null, [t('m_title')]), h('p', { class: 's-desc' }, [t('m_desc')])]));
    view.appendChild(h('div', { class: 'chips vm-days' }, days.map(function (d) {
      return h('button', { class: 'chip' + (d.day === MAPX.day ? ' on' : ''), onclick: function () { MAPX.day = d.day; redraw(true); } }, [loc(d.label)]);
    })));
    view.appendChild(h('div', { class: 'seg' }, [['place', t('m_places')], ['route', t('m_route') + (route.length ? ' ' + route.length : '')]].map(function (o) {
      return h('button', { class: MAPX.mode === o[0] ? 'on' : '', onclick: function () { MAPX.mode = o[0]; redraw(true); } }, [o[1]]);
    })));
    // level switcher: whole-venue 3D stack, then one plan per level
    view.appendChild(h('div', { class: 'seg vm-lvs' }, [['3d', t('m_3d')]].concat(PLAN.levels.slice().reverse().map(function (lv) { return [lv, lvName(lv)]; })).map(function (o) {
      var dot = o[0] !== '3d' && (st.route ? lvCount(o[0], 'step') : lvCount(o[0], 'live'));
      return h('button', { class: (MAPX.lv === o[0] ? 'on' : '') + (dot ? ' dot' : ''), onclick: function () { MAPX.lv = o[0]; MAPX.zoom = 1; redraw(true); } }, [o[1]]);
    })));

    function pick(id) {
      if (!id || !PLAN.rooms[id]) return;
      if (id === 'E2C' && MAPX.sel === 'E2C') { MAPX.sel = null; } else MAPX.sel = MAPX.sel === id ? null : id;
      MAPX.mode = 'place'; redraw(true);
    }
    function roomFromEvent(ev) {
      var n = ev.target;
      while (n && n !== ev.currentTarget) { if (n.getAttribute && n.getAttribute('data-room')) return n.getAttribute('data-room'); n = n.parentNode; }
      return null;
    }
    if (MAPX.lv === '3d') {
      var stack = h('div', { class: 'vm-stack' });
      PLAN.levels.forEach(function (lv) {
        var mini = Object.assign({}, st, { mini: true });
        var sk = h('span', { class: 'vm-lsk' });
        sk.innerHTML = planSvg(lv, mini);
        stack.appendChild(h('button', { class: 'vm-layer', onclick: function () { MAPX.lv = lv; MAPX.zoom = 1; redraw(true); } }, [
          h('span', { class: 'vm-ltag' }, [lvName(lv)]), sk,
          h('span', { class: 'vm-linfo' }, [VENUE.order.map(function (b) { return VENUE.zones[b + lv]; }).filter(Boolean).join(' · ')])
        ]));
      });
      view.appendChild(stack);
      view.appendChild(h('div', { class: 'prog-note' }, [t('m_tap3d')]));
    } else {
      var lv = MAPX.lv;
      var wrap = h('div', { class: 'pl-wrap' });
      var inner = h('div', { class: 'pl-inner', style: 'width:' + Math.round(MAPX.zoom * 100) + '%', onclick: function (ev) { pick(roomFromEvent(ev)); } });
      inner.innerHTML = planSvg(lv, st);
      wrap.appendChild(inner);
      view.appendChild(h('div', { class: 'pl-bar' }, [
        h('span', { class: 'pl-lv' }, [lvName(lv) + ' · ' + VENUE.order.map(function (b) { return VENUE.zones[b + lv] ? VENUE.blds[b].short : null; }).filter(Boolean).join(' / ')]),
        h('span', { class: 'pl-zoom' }, [
          h('button', { onclick: function () { MAPX.zoom = Math.max(1, MAPX.zoom - 0.75); redraw(true); } }, ['−']),
          h('button', { onclick: function () { MAPX.zoom = Math.min(4, MAPX.zoom + 0.75); redraw(true); } }, ['+'])
        ])
      ]));
      var okB = PLAN.has[lv] || '';
      if (MAPX.focus !== 'all' && okB.indexOf(MAPX.focus) < 0) { MAPX.focus = 'all'; return redraw(true); }
      view.appendChild(h('div', { class: 'seg vm-focus' }, [['all', t('m_all')], ['T', 'TikTok'], ['E', 'Exhibition'], ['C', 'Convention']].filter(function (o) {
        return o[0] === 'all' || okB.indexOf(o[0]) >= 0;
      }).map(function (o) {
        return h('button', { class: MAPX.focus === o[0] ? 'on' : '', onclick: function () { MAPX.focus = o[0]; MAPX.zoom = 1; redraw(true); } }, [o[1]]);
      })));
      view.appendChild(wrap);
      view.appendChild(h('div', { class: 'pl-legend' }, [t('m_legend'), ' ',
        h('a', { href: PLAN.pdf[lv], target: '_blank', rel: 'noopener' }, [t('m_l_this') + ' ↗'])]));
      // centre the selected room (or the busiest building) when zoomed in
      setTimeout(function () {
        if (!wrap.clientWidth || MAPX.zoom <= 1) return;
        var r = MAPX.sel && PLAN.rooms[MAPX.sel] && PLAN.rooms[MAPX.sel][0] === lv ? PLAN.rooms[MAPX.sel] : null;
        var fv = PLAN.focus[MAPX.focus] || PLAN.vb;
        var cx = r ? r[1] + r[3] / 2 : fv[0] + fv[2] / 2, cy = r ? r[2] + r[4] / 2 : fv[1] + fv[3] / 2;
        var k = wrap.clientWidth * MAPX.zoom / fv[2];
        wrap.scrollLeft = (cx - fv[0]) * k - wrap.clientWidth / 2;
        wrap.scrollTop = (cy - fv[1]) * k - wrap.clientHeight / 2;
      }, 0);
      var facs = [];
      VENUE.order.forEach(function (b) { (VENUE.fac[b + lv] || []).forEach(function (f) { facs.push(f[0] + ' ' + (state.lang === 'ko' ? f[1] : f[2]) + ' — ' + VENUE.blds[b].short); }); });
      if (facs.length) view.appendChild(h('details', { class: 'vm-facs' }, [h('summary', null, [t('m_fac') + ' · ' + facs.length])].concat(facs.map(function (x) { return h('span', null, [x]); }))));
    }

    var panel = h('div', { class: 'vm-panel' });
    view.appendChild(panel);
    function evRow(e, extra) {
      var isLive = live(e), pinned = !!wish.events[e.id] || route.some(function (it) { return it.ev.id === e.id; });
      var ids = roomIds(e.room);
      return h('div', { class: 'vm-ev' + (isLive ? ' live' : '') + (isToday && e.end && !e.endNextDay && e.end < now.hm ? ' past' : '') }, [
        h('button', { class: 'vm-evmain', onclick: function () { openEvent(e, day); } }, [
          h('span', { class: 'vm-evt' }, [fmtRange(e, day.loc, ' +1') || '—']),
          h('span', { class: 'vm-evb' }, [
            h('b', null, [(pinned ? '⭐ ' : '') + loc(e.title)]),
            h('span', null, [[loc(e.typeName), e.room ? roomWithFloor(e.room) : ''].filter(Boolean).join(' · ') + (isLive ? ' · ' + t('m_now') : '')]),
            extra || null
          ])
        ]),
        ids.length ? h('button', { class: 'vm-pin', title: t('m_open'), onclick: function () {
          MAPX.sel = ids[0]; MAPX.lv = PLAN.rooms[ids[0]][0]; MAPX.zoom = 1; MAPX.focus = bldOf(ids[0]); redraw(false); window.scrollTo(0, 0);
        } }, ['📍']) : null
      ]);
    }
    if (MAPX.mode === 'route') {
      if (!route.length) panel.appendChild(h('div', { class: 'empty' }, [t('m_route_empty')]));
      var prev = null;
      route.forEach(function (it, i) {
        var z = placeOf(it.ev.room);
        if (i > 0) {
          var mv = (prev && z) ? (prev === z ? t('m_same') : moveHint(prev, z)) : '';
          if (mv) panel.appendChild(h('div', { class: 'vm-move' }, ['↓ ' + t('m_move') + ': ' + mv]));
        }
        var boards = it.papers.map(function (w) { return w.pos; }).filter(Boolean).sort();
        var extra = it.papers.length ? h('span', { class: 'vm-boards' }, [t('m_posters') + ' ' + it.papers.length + (boards.length ? ' · ' + boards.join(', ') : '')]) : null;
        var row = evRow(it.ev, extra);
        row.insertBefore(h('i', { class: 'vm-num' }, [String(i + 1)]), row.firstChild);
        panel.appendChild(row);
        if (z) prev = z;
      });
    } else if (MAPX.sel && PLAN.rooms[MAPX.sel]) {
      var sr = PLAN.rooms[MAPX.sel];
      var evs = (byRoom[MAPX.sel] || []).slice().sort(function (a, b) { return (a.start || '').localeCompare(b.start || ''); });
      panel.appendChild(h('div', { class: 'vm-ph' }, ['📍 ' + sr[5] + ' · ' + lvName(sr[0])]));
      if (!evs.length) panel.appendChild(h('div', { class: 'empty' }, [t('m_none')]));
      evs.forEach(function (e) { panel.appendChild(evRow(e)); });
    } else {
      var liveAll = day.events.filter(function (e) { return live(e) && placeOf(e.room); });
      if (liveAll.length) {
        panel.appendChild(h('div', { class: 'vm-ph' }, ['● ' + t('m_now')]));
        liveAll.forEach(function (e) { panel.appendChild(evRow(e)); });
      } else panel.appendChild(h('div', { class: 'prog-note' }, [t('m_pick')]));
    }
    view.appendChild(h('div', { class: 'chips vm-links' }, [
      ['https://iccsydney.com.au/organisers/organiser-toolkit/floor-plans/', t('m_l_plans')],
      ['https://iccsydney.com.au/wp-content/uploads/2025/11/251114-ICCS-Navigational-Map.pdf', t('m_l_pdf')],
      ['https://iccsydney.com.au/360-interactive-tour/', t('m_l_360')],
      ['https://neurips.cc/Conferences/2026/Sydney-AtTheConference', t('m_l_nips')]
    ].map(function (l) { return h('a', { class: 'chip', href: l[0], target: '_blank', rel: 'noopener' }, [l[1] + ' ↗']); })));
    view.appendChild(h('div', { class: 'prog-note' }, [t('m_note')]));
  }

  function renderFooter() {
    var kids = [h('div', null, [t('footer')])];
    if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
      var btn = h('button', {
        class: 'offline-btn',
        onclick: function () {
          btn.disabled = true;
          btn.textContent = t('offline_saving');
          loadAllPapers(function (done, total) {
            btn.textContent = t('offline_saving') + done + '/' + total;
          }).then(function () {
            btn.textContent = t('offline_done');
          });
        }
      }, [t('offline_save')]);
      kids.push(h('div', { class: 'offline-row' }, [btn, h('span', { class: 'offline-desc' }, [t('offline_desc')])]));
    }
    return h('footer', null, kids);
  }

  // ---------------- PWA ----------------
  var installEvt = null;
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('sw.js').catch(function () { /* non-fatal */ });
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    installEvt = e;
    var b = document.getElementById('btn-install');
    if (b) b.style.display = '';
  });
  window.addEventListener('appinstalled', function () {
    installEvt = null;
    var b = document.getElementById('btn-install');
    if (b) b.style.display = 'none';
  });

  // ---------------- boot ----------------
  // dev/test: seed pins from URL (in-memory only; persisted on next user toggle)
  if (params.get('pin')) {
    params.get('pin').split(',').forEach(function (id) {
      if (id.indexOf('@') > 0) {
        var pr = id.split('@');
        wish.papers[pr[0]] = { s: pr[1] };
      } else {
        wish.events[id] = 1;
      }
    });
  }
  if (params.get('chip')) state.chip = params.get('chip');

  var savedTheme = params.get('theme') || localStorage.getItem('nips_theme');
  if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
  else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  render();
  pullWish();
  loadReplay();
  window.addEventListener('online', function () { sync.fails = 0; (localStorage.getItem('nips_sync_dirty') ? pushWish : pullWish)(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') pullWish(); });
  setInterval(function () { if (document.visibilityState === 'visible') pullWish(); }, 60000);

  // deep link: ?open=<eventId> opens that event's detail modal
  var openId = params.get('open');
  if (openId) {
    SCHED.days.forEach(function (d) {
      d.events.forEach(function (e) {
        if (e.id === openId) {
          if (state.day !== d.day) { state.loc = d.loc; state.day = d.day; render(); }
          openEvent(e, d);
        }
      });
    });
  }
})();
