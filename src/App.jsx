import React, { useState, useEffect } from 'react';
import { Shuffle, RotateCcw, Trophy, Clock } from 'lucide-react';

const FlagShisenSho = () => {
  const getFlagStyle = (code) => {
    const flags = {
      'kr': { background: 'linear-gradient(180deg, #fff 33%, #c60c30 33%, #c60c30 66%, #fff 66%)' },
      'jp': { background: 'radial-gradient(circle at center, #bc002d 30%, #fff 30%)' },
      'cn': { background: 'linear-gradient(180deg, #de2910 0%, #de2910 100%)' },
      'us': { background: 'repeating-linear-gradient(0deg, #b22234 0px, #b22234 7.69%, #fff 7.69%, #fff 15.38%)' },
      'gb': { background: 'linear-gradient(45deg, #012169 40%, #fff 40%, #fff 60%, #c8102e 60%)' },
      'fr': { background: 'linear-gradient(90deg, #002395 33%, #fff 33%, #fff 66%, #ed2939 66%)' },
      'de': { background: 'linear-gradient(180deg, #000 33%, #d00 33%, #d00 66%, #ffce00 66%)' },
      'it': { background: 'linear-gradient(90deg, #009246 33%, #fff 33%, #fff 66%, #ce2b37 66%)' },
      'es': { background: 'linear-gradient(180deg, #c60b1e 25%, #ffc400 25%, #ffc400 75%, #c60b1e 75%)' },
      'br': { background: 'linear-gradient(180deg, #009c3b 0%, #009c3b 100%)' },
      'ca': { background: 'linear-gradient(90deg, #ff0000 25%, #fff 25%, #fff 75%, #ff0000 75%)' },
      'au': { background: 'linear-gradient(135deg, #012169 50%, #012169 50%)' },
      'ru': { background: 'linear-gradient(180deg, #fff 33%, #0039a6 33%, #0039a6 66%, #d52b1e 66%)' },
      'in': { background: 'linear-gradient(180deg, #ff9933 33%, #fff 33%, #fff 66%, #138808 66%)' },
      'mx': { background: 'linear-gradient(90deg, #006847 33%, #fff 33%, #fff 66%, #ce1126 66%)' },
      'ar': { background: 'linear-gradient(180deg, #75aadb 33%, #fff 33%, #fff 66%, #75aadb 66%)' },
      'za': { background: 'linear-gradient(135deg, #007a4d 50%, #ffb612 50%)' },
      'eg': { background: 'linear-gradient(180deg, #c00 33%, #fff 33%, #fff 66%, #000 66%)' },
      'nl': { background: 'linear-gradient(180deg, #ae1c28 33%, #fff 33%, #fff 66%, #21468b 66%)' },
      'se': { background: 'linear-gradient(90deg, #006aa7 40%, #fecc00 40%, #fecc00 60%, #006aa7 60%)' },
      'no': { background: 'linear-gradient(90deg, #ba0c2f 40%, #fff 40%, #fff 60%, #00205b 60%)' },
      'ch': { background: 'linear-gradient(90deg, #ff0000 40%, #fff 40%, #fff 60%, #ff0000 60%)' },
      'at': { background: 'linear-gradient(180deg, #ed2939 33%, #fff 33%, #fff 66%, #ed2939 66%)' },
      'be': { background: 'linear-gradient(90deg, #000 33%, #ffd90c 33%, #ffd90c 66%, #ef3340 66%)' },
      'pl': { background: 'linear-gradient(180deg, #fff 50%, #dc143c 50%)' },
      'gr': { background: 'repeating-linear-gradient(180deg, #0d5eaf 0px, #0d5eaf 11.11%, #fff 11.11%, #fff 22.22%)' },
      'pt': { background: 'linear-gradient(90deg, #006600 40%, #ff0000 40%)' },
      'tr': { background: 'linear-gradient(180deg, #e30a17 0%, #e30a17 100%)' },
      'th': { background: 'linear-gradient(180deg, #ed1c24 20%, #fff 20%, #fff 40%, #241d4f 40%, #241d4f 60%, #fff 60%, #fff 80%, #ed1c24 80%)' },
      'vn': { background: 'linear-gradient(180deg, #da251d 0%, #da251d 100%)' },
      'id': { background: 'linear-gradient(180deg, #ff0000 50%, #fff 50%)' },
      'sa': { background: 'linear-gradient(180deg, #165b34 0%, #165b34 100%)' },
      'ae': { background: 'linear-gradient(180deg, #00732f 33%, #fff 33%, #fff 66%, #000 66%)' },
      'il': { background: 'linear-gradient(180deg, #0038b8 15%, #fff 15%, #fff 85%, #0038b8 85%)' },
      'sg': { background: 'linear-gradient(180deg, #ed2939 50%, #fff 50%)' },
      'my': { background: 'repeating-linear-gradient(180deg, #cc0001 0px, #cc0001 7.14%, #fff 7.14%, #fff 14.28%)' },
      'ph': { background: 'linear-gradient(90deg, #0038a8 50%, #ce1126 50%)' },
      'nz': { background: 'linear-gradient(135deg, #00247d 50%, #00247d 50%)' },
      'fi': { background: 'linear-gradient(90deg, #fff 40%, #003580 40%, #003580 60%, #fff 60%)' },
      'dk': { background: 'linear-gradient(90deg, #c60c30 40%, #fff 40%, #fff 60%, #c60c30 60%)' },
      'ie': { background: 'linear-gradient(90deg, #169b62 33%, #fff 33%, #fff 66%, #ff883e 66%)' },
      'cz': { background: 'linear-gradient(180deg, #fff 50%, #d7141a 50%)' },
      'hu': { background: 'linear-gradient(180deg, #cd2a3e 33%, #fff 33%, #fff 66%, #436f4d 66%)' },
      'ro': { background: 'linear-gradient(90deg, #002b7f 33%, #fcd116 33%, #fcd116 66%, #ce1126 66%)' },
      'ua': { background: 'linear-gradient(180deg, #005bbb 50%, #ffd500 50%)' },
      'cl': { background: 'linear-gradient(180deg, #fff 50%, #d52b1e 50%)' },
      'co': { background: 'linear-gradient(180deg, #fcd116 50%, #003893 75%, #ce1126 75%)' },
      'pe': { background: 'linear-gradient(90deg, #d91023 33%, #fff 33%, #fff 66%, #d91023 66%)' },
      'ng': { background: 'linear-gradient(90deg, #008751 33%, #fff 33%, #fff 66%, #008751 66%)' },
      'ke': { background: 'linear-gradient(180deg, #000 33%, #bc0000 33%, #bc0000 66%, #006600 66%)' },
    };
    return flags[code] || { background: '#ccc' };
  };

  const FLAGS = [
    { code: 'kr', name: '대한민국' },
    { code: 'jp', name: '일본' },
    { code: 'cn', name: '중국' },
    { code: 'us', name: '미국' },
    { code: 'gb', name: '영국' },
    { code: 'fr', name: '프랑스' },
    { code: 'de', name: '독일' },
    { code: 'it', name: '이탈리아' },
    { code: 'es', name: '스페인' },
    { code: 'br', name: '브라질' },
    { code: 'ca', name: '캐나다' },
    { code: 'au', name: '호주' },
    { code: 'ru', name: '러시아' },
    { code: 'in', name: '인도' },
    { code: 'mx', name: '멕시코' },
    { code: 'ar', name: '아르헨티나' },
    { code: 'za', name: '남아공' },
    { code: 'eg', name: '이집트' },
    { code: 'nl', name: '네덜란드' },
    { code: 'se', name: '스웨덴' },
    { code: 'no', name: '노르웨이' },
    { code: 'ch', name: '스위스' },
    { code: 'at', name: '오스트리아' },
    { code: 'be', name: '벨기에' },
    { code: 'pl', name: '폴란드' },
    { code: 'gr', name: '그리스' },
    { code: 'pt', name: '포르투갈' },
    { code: 'tr', name: '터키' },
    { code: 'th', name: '태국' },
    { code: 'vn', name: '베트남' },
    { code: 'id', name: '인도네시아' },
    { code: 'sa', name: '사우디' },
    { code: 'ae', name: 'UAE' },
    { code: 'il', name: '이스라엘' },
    { code: 'sg', name: '싱가포르' },
    { code: 'my', name: '말레이시아' },
    { code: 'ph', name: '필리핀' },
    { code: 'nz', name: '뉴질랜드' },
    { code: 'fi', name: '핀란드' },
    { code: 'dk', name: '덴마크' },
    { code: 'ie', name: '아일랜드' },
    { code: 'cz', name: '체코' },
    { code: 'hu', name: '헝가리' },
    { code: 'ro', name: '루마니아' },
    { code: 'ua', name: '우크라이나' },
    { code: 'cl', name: '칠레' },
    { code: 'co', name: '콜롬비아' },
    { code: 'pe', name: '페루' },
    { code: 'ng', name: '나이지리아' },
    { code: 'ke', name: '케냐' },
  ];

  const ROWS = 10;
  const COLS = 10;
  
  const [board, setBoard] = useState([]);
  const [selected, setSelected] = useState(null);
  const [matched, setMatched] = useState(new Set());
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [animatingPath, setAnimatingPath] = useState(null);
  const [exploding, setExploding] = useState(new Set());
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintPair, setHintPair] = useState(null);
  const [shufflesUsed, setShufflesUsed] = useState(0);
  const [bestTimes, setBestTimes] = useState([]);

  // 최고 기록 불러오기
  const loadBestTimes = () => {
    try {
      const saved = localStorage.getItem('flagShisenShoBestTimes');
      if (saved) {
        const times = JSON.parse(saved);
        setBestTimes(times);
      }
    } catch (error) {
      console.error('Failed to load best times:', error);
    }
  };

  // 최고 기록 저장
  const saveBestTime = (time, moves, score, hints, shuffles) => {
    const newRecord = {
      time,
      moves,
      score,
      hintsUsed: hints,
      shufflesUsed: shuffles,
      date: new Date().toLocaleString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    const updatedTimes = [...bestTimes, newRecord]
      .sort((a, b) => a.time - b.time) // 시간이 짧은 순
      .slice(0, 3); // 상위 3개만

    setBestTimes(updatedTimes);
    localStorage.setItem('flagShisenShoBestTimes', JSON.stringify(updatedTimes));
  };

  // 게임 상태 저장
  const saveGameState = () => {
    const gameState = {
      board,
      matched: Array.from(matched),
      score,
      moves,
      time,
      isPlaying,
      gameWon,
      hintsUsed,
      shufflesUsed,
      timestamp: Date.now()
    };
    localStorage.setItem('flagShisenShoGame', JSON.stringify(gameState));
  };

  // 게임 상태 불러오기
  const loadGameState = () => {
    try {
      const saved = localStorage.getItem('flagShisenShoGame');
      if (saved) {
        const gameState = JSON.parse(saved);
        setBoard(gameState.board || []);
        setMatched(new Set(gameState.matched || []));
        setScore(gameState.score || 0);
        setMoves(gameState.moves || 0);
        setTime(gameState.time || 0);
        setIsPlaying(gameState.isPlaying || false);
        setGameWon(gameState.gameWon || false);
        setHintsUsed(gameState.hintsUsed || 0);
        setShufflesUsed(gameState.shufflesUsed || 0);
        return true;
      }
    } catch (error) {
      console.error('Failed to load game state:', error);
    }
    return false;
  };

  // 게임 상태 삭제
  const clearGameState = () => {
    localStorage.removeItem('flagShisenShoGame');
  };

  // 게임 초기화
  const initializeGame = () => {
    // 저장된 게임 상태 삭제
    clearGameState();
    
    const totalTiles = ROWS * COLS;
    const pairsNeeded = totalTiles / 2;
    const selectedFlags = FLAGS.slice(0, pairsNeeded);
    
    let tiles = [];
    let attempts = 0;
    const maxAttempts = 50;
    
    // 유효한 매칭이 있는 배치를 찾을 때까지 반복
    while (attempts < maxAttempts) {
      tiles = [];
      selectedFlags.forEach((flag, idx) => {
        tiles.push({ id: idx * 2, ...flag });
        tiles.push({ id: idx * 2 + 1, ...flag });
      });
      
      // 셔플
      for (let i = tiles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
      }
      
      // 유효한 매칭이 있는지 확인
      if (hasValidMoves(tiles, new Set())) {
        break;
      }
      
      attempts++;
    }
    
    setBoard(tiles);
    setSelected(null);
    setMatched(new Set());
    setScore(0);
    setMoves(0);
    setTime(0);
    setIsPlaying(true);
    setGameWon(false);
    setAnimatingPath(null);
    setExploding(new Set());
    setHintsUsed(0);
    setHintPair(null);
    setShufflesUsed(0);
  };

  // 게임 상태가 변경될 때마다 저장
  useEffect(() => {
    if (board.length > 0 && isPlaying) {
      saveGameState();
    }
  }, [board, matched, score, moves, time, isPlaying, gameWon, hintsUsed, shufflesUsed]);

  // 타이머
  useEffect(() => {
    let interval;
    if (isPlaying && !gameWon) {
      interval = setInterval(() => {
        setTime(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, gameWon]);

  // 승리 체크
  useEffect(() => {
    if (matched.size === board.length && board.length > 0) {
      setGameWon(true);
      setIsPlaying(false);
      // 최고 기록 저장
      saveBestTime(time, moves, score, hintsUsed, shufflesUsed);
      // 게임 완료 시 저장된 상태 삭제
      clearGameState();
    }
  }, [matched, board]);

  // 경로 찾기 (사천성 규칙 + 외곽 경로)
  const findPath = (idx1, idx2) => {
    if (idx1 === idx2) return null;
    
    const pos1 = { row: Math.floor(idx1 / COLS), col: idx1 % COLS };
    const pos2 = { row: Math.floor(idx2 / COLS), col: idx2 % COLS };
    
    // 직선 연결 체크
    let path = canConnectStraight(pos1, pos2);
    if (path) return path;
    
    // 한 번 꺾어서 연결
    path = canConnectOneCorner(pos1, pos2);
    if (path) return path;
    
    // 두 번 꺾어서 연결
    path = canConnectTwoCorners(pos1, pos2);
    if (path) return path;
    
    // 외곽을 통한 연결 (상하좌우 가장자리)
    path = canConnectViaEdges(pos1, pos2);
    if (path) return path;
    
    return null;
  };

  const isPathClear = (pos1, pos2) => {
    if (pos1.row === pos2.row) {
      const minCol = Math.min(pos1.col, pos2.col);
      const maxCol = Math.max(pos1.col, pos2.col);
      for (let col = minCol + 1; col < maxCol; col++) {
        const idx = pos1.row * COLS + col;
        if (!matched.has(idx)) return false;
      }
      return true;
    }
    
    if (pos1.col === pos2.col) {
      const minRow = Math.min(pos1.row, pos2.row);
      const maxRow = Math.max(pos1.row, pos2.row);
      for (let row = minRow + 1; row < maxRow; row++) {
        const idx = row * COLS + pos1.col;
        if (!matched.has(idx)) return false;
      }
      return true;
    }
    
    return false;
  };

  const canConnectStraight = (pos1, pos2) => {
    if (isPathClear(pos1, pos2)) {
      return [pos1, pos2];
    }
    return null;
  };

  const canConnectOneCorner = (pos1, pos2) => {
    const corner1 = { row: pos1.row, col: pos2.col };
    const corner2 = { row: pos2.row, col: pos1.col };
    
    const idx1 = corner1.row * COLS + corner1.col;
    const idx2 = corner2.row * COLS + corner2.col;
    
    if (matched.has(idx1) && isPathClear(pos1, corner1) && isPathClear(corner1, pos2)) {
      return [pos1, corner1, pos2];
    }
    
    if (matched.has(idx2) && isPathClear(pos1, corner2) && isPathClear(corner2, pos2)) {
      return [pos1, corner2, pos2];
    }
    
    return null;
  };

  const canConnectTwoCorners = (pos1, pos2) => {
    // 가로 확장
    for (let col = 0; col < COLS; col++) {
      if (col === pos1.col || col === pos2.col) continue;
      const mid1 = { row: pos1.row, col };
      const mid2 = { row: pos2.row, col };
      const midIdx1 = mid1.row * COLS + mid1.col;
      const midIdx2 = mid2.row * COLS + mid2.col;
      
      if (matched.has(midIdx1) && matched.has(midIdx2) &&
          isPathClear(pos1, mid1) && 
          isPathClear(mid1, mid2) && 
          isPathClear(mid2, pos2)) {
        return [pos1, mid1, mid2, pos2];
      }
    }
    
    // 세로 확장
    for (let row = 0; row < ROWS; row++) {
      if (row === pos1.row || row === pos2.row) continue;
      const mid1 = { row, col: pos1.col };
      const mid2 = { row, col: pos2.col };
      const midIdx1 = mid1.row * COLS + mid1.col;
      const midIdx2 = mid2.row * COLS + mid2.col;
      
      if (matched.has(midIdx1) && matched.has(midIdx2) &&
          isPathClear(pos1, mid1) && 
          isPathClear(mid1, mid2) && 
          isPathClear(mid2, pos2)) {
        return [pos1, mid1, mid2, pos2];
      }
    }
    
    return null;
  };

  const canConnectViaEdges = (pos1, pos2) => {
    // 상단 가장자리를 통한 연결
    const topEdge1 = { row: -1, col: pos1.col };
    const topEdge2 = { row: -1, col: pos2.col };
    if (canReachEdge(pos1, 'top') && canReachEdge(pos2, 'top')) {
      return [pos1, topEdge1, topEdge2, pos2];
    }
    
    // 하단 가장자리를 통한 연결
    const bottomEdge1 = { row: ROWS, col: pos1.col };
    const bottomEdge2 = { row: ROWS, col: pos2.col };
    if (canReachEdge(pos1, 'bottom') && canReachEdge(pos2, 'bottom')) {
      return [pos1, bottomEdge1, bottomEdge2, pos2];
    }
    
    // 좌측 가장자리를 통한 연결
    const leftEdge1 = { row: pos1.row, col: -1 };
    const leftEdge2 = { row: pos2.row, col: -1 };
    if (canReachEdge(pos1, 'left') && canReachEdge(pos2, 'left')) {
      return [pos1, leftEdge1, leftEdge2, pos2];
    }
    
    // 우측 가장자리를 통한 연결
    const rightEdge1 = { row: pos1.row, col: COLS };
    const rightEdge2 = { row: pos2.row, col: COLS };
    if (canReachEdge(pos1, 'right') && canReachEdge(pos2, 'right')) {
      return [pos1, rightEdge1, rightEdge2, pos2];
    }
    
    return null;
  };

  const canReachEdge = (pos, edge) => {
    switch (edge) {
      case 'top':
        // 위쪽으로 가는 경로가 비어있는지 확인
        for (let row = 0; row < pos.row; row++) {
          const idx = row * COLS + pos.col;
          if (!matched.has(idx)) return false;
        }
        return true;
      case 'bottom':
        // 아래쪽으로 가는 경로가 비어있는지 확인
        for (let row = pos.row + 1; row < ROWS; row++) {
          const idx = row * COLS + pos.col;
          if (!matched.has(idx)) return false;
        }
        return true;
      case 'left':
        // 왼쪽으로 가는 경로가 비어있는지 확인
        for (let col = 0; col < pos.col; col++) {
          const idx = pos.row * COLS + col;
          if (!matched.has(idx)) return false;
        }
        return true;
      case 'right':
        // 오른쪽으로 가는 경로가 비어있는지 확인
        for (let col = pos.col + 1; col < COLS; col++) {
          const idx = pos.row * COLS + col;
          if (!matched.has(idx)) return false;
        }
        return true;
      default:
        return false;
    }
  };

  const handleTileClick = (idx) => {
    if (matched.has(idx) || !isPlaying || gameWon || exploding.size > 0) return;
    
    // 힌트 표시 제거
    setHintPair(null);
    
    if (selected === null) {
      setSelected(idx);
    } else if (selected === idx) {
      setSelected(null);
    } else {
      setMoves(moves + 1);
      
      const path = board[selected].code === board[idx].code ? findPath(selected, idx) : null;
      
      if (path) {
        // 박수 소리 재생
        playClap();
        
        // 경로 애니메이션 표시
        setAnimatingPath(path);
        setExploding(new Set([selected, idx]));
        
        // 애니메이션 후 매칭 처리
        setTimeout(() => {
          const newMatched = new Set(matched);
          newMatched.add(selected);
          newMatched.add(idx);
          setMatched(newMatched);
          setScore(score + 100);
          setSelected(null);
          setAnimatingPath(null);
          setExploding(new Set());
        }, 800);
      } else {
        setSelected(idx);
      }
    }
  };

  // 박수 소리 재생 함수
  const playClap = () => {
    // Web Audio API를 사용하여 박수 소리 생성
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // 두 번의 짧은 화이트 노이즈로 박수 소리 시뮬레이션
    const createClap = (startTime) => {
      const bufferSize = audioContext.sampleRate * 0.05; // 50ms
      const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
      const data = buffer.getChannelData(0);
      
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
      }
      
      const noise = audioContext.createBufferSource();
      noise.buffer = buffer;
      
      const filter = audioContext.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 1000;
      
      const gainNode = audioContext.createGain();
      gainNode.gain.setValueAtTime(0.3, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.05);
      
      noise.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      noise.start(startTime);
      noise.stop(startTime + 0.05);
    };
    
    const now = audioContext.currentTime;
    createClap(now);
    createClap(now + 0.06);
  };

  const showHint = () => {
    if (!isPlaying || gameWon) return;
    
    // 모든 타일 쌍 검사
    for (let i = 0; i < board.length; i++) {
      if (matched.has(i)) continue;
      
      for (let j = i + 1; j < board.length; j++) {
        if (matched.has(j)) continue;
        
        if (board[i].code === board[j].code) {
          const path = findPath(i, j);
          if (path) {
            // 힌트 발견
            setHintPair([i, j]);
            setHintsUsed(hintsUsed + 1);
            
            // 3초 후 힌트 제거
            setTimeout(() => {
              setHintPair(null);
            }, 3000);
            
            return;
          }
        }
      }
    }
    
    // 가능한 쌍이 없으면 알림
    alert('매칭 가능한 쌍이 없습니다! 섞기를 사용하세요.');
  };

  // 현재 보드에 가능한 매칭이 있는지 확인
  const hasValidMoves = (currentBoard, currentMatched) => {
    for (let i = 0; i < currentBoard.length; i++) {
      if (currentMatched.has(i)) continue;
      
      for (let j = i + 1; j < currentBoard.length; j++) {
        if (currentMatched.has(j)) continue;
        
        if (currentBoard[i].code === currentBoard[j].code) {
          const pos1 = { row: Math.floor(i / COLS), col: i % COLS };
          const pos2 = { row: Math.floor(j / COLS), col: j % COLS };
          
          const path = findPathForCheck(pos1, pos2, currentMatched);
          
          if (path) {
            return true;
          }
        }
      }
    }
    return false;
  };

  // 경로 찾기 (매칭 체크용)
  const findPathForCheck = (pos1, pos2, currentMatched) => {
    if (pos1.row === pos2.row && pos1.col === pos2.col) return null;
    
    // 직선 연결 체크
    let path = canConnectStraightCheck(pos1, pos2, currentMatched);
    if (path) return path;
    
    // 한 번 꺾어서 연결
    path = canConnectOneCornerCheck(pos1, pos2, currentMatched);
    if (path) return path;
    
    // 두 번 꺾어서 연결
    path = canConnectTwoCornersCheck(pos1, pos2, currentMatched);
    if (path) return path;
    
    // 외곽을 통한 연결
    path = canConnectViaEdgesCheck(pos1, pos2, currentMatched);
    if (path) return path;
    
    return null;
  };

  const isPathClearCheck = (pos1, pos2, currentMatched) => {
    if (pos1.row === pos2.row) {
      const minCol = Math.min(pos1.col, pos2.col);
      const maxCol = Math.max(pos1.col, pos2.col);
      for (let col = minCol + 1; col < maxCol; col++) {
        const idx = pos1.row * COLS + col;
        if (!currentMatched.has(idx)) return false;
      }
      return true;
    }
    
    if (pos1.col === pos2.col) {
      const minRow = Math.min(pos1.row, pos2.row);
      const maxRow = Math.max(pos1.row, pos2.row);
      for (let row = minRow + 1; row < maxRow; row++) {
        const idx = row * COLS + pos1.col;
        if (!currentMatched.has(idx)) return false;
      }
      return true;
    }
    
    return false;
  };

  const canConnectStraightCheck = (pos1, pos2, currentMatched) => {
    if (isPathClearCheck(pos1, pos2, currentMatched)) {
      return [pos1, pos2];
    }
    return null;
  };

  const canConnectOneCornerCheck = (pos1, pos2, currentMatched) => {
    const corner1 = { row: pos1.row, col: pos2.col };
    const corner2 = { row: pos2.row, col: pos1.col };
    
    const idx1 = corner1.row * COLS + corner1.col;
    const idx2 = corner2.row * COLS + corner2.col;
    
    if (currentMatched.has(idx1) && isPathClearCheck(pos1, corner1, currentMatched) && isPathClearCheck(corner1, pos2, currentMatched)) {
      return [pos1, corner1, pos2];
    }
    
    if (currentMatched.has(idx2) && isPathClearCheck(pos1, corner2, currentMatched) && isPathClearCheck(corner2, pos2, currentMatched)) {
      return [pos1, corner2, pos2];
    }
    
    return null;
  };

  const canConnectTwoCornersCheck = (pos1, pos2, currentMatched) => {
    for (let col = 0; col < COLS; col++) {
      if (col === pos1.col || col === pos2.col) continue;
      const mid1 = { row: pos1.row, col };
      const mid2 = { row: pos2.row, col };
      const midIdx1 = mid1.row * COLS + mid1.col;
      const midIdx2 = mid2.row * COLS + mid2.col;
      
      if (currentMatched.has(midIdx1) && currentMatched.has(midIdx2) &&
          isPathClearCheck(pos1, mid1, currentMatched) && 
          isPathClearCheck(mid1, mid2, currentMatched) && 
          isPathClearCheck(mid2, pos2, currentMatched)) {
        return [pos1, mid1, mid2, pos2];
      }
    }
    
    for (let row = 0; row < ROWS; row++) {
      if (row === pos1.row || row === pos2.row) continue;
      const mid1 = { row, col: pos1.col };
      const mid2 = { row, col: pos2.col };
      const midIdx1 = mid1.row * COLS + mid1.col;
      const midIdx2 = mid2.row * COLS + mid2.col;
      
      if (currentMatched.has(midIdx1) && currentMatched.has(midIdx2) &&
          isPathClearCheck(pos1, mid1, currentMatched) && 
          isPathClearCheck(mid1, mid2, currentMatched) && 
          isPathClearCheck(mid2, pos2, currentMatched)) {
        return [pos1, mid1, mid2, pos2];
      }
    }
    
    return null;
  };

  const canConnectViaEdgesCheck = (pos1, pos2, currentMatched) => {
    const canReachEdgeCheck = (pos, edge, currentMatched) => {
      switch (edge) {
        case 'top':
          for (let row = 0; row < pos.row; row++) {
            const idx = row * COLS + pos.col;
            if (!currentMatched.has(idx)) return false;
          }
          return true;
        case 'bottom':
          for (let row = pos.row + 1; row < ROWS; row++) {
            const idx = row * COLS + pos.col;
            if (!currentMatched.has(idx)) return false;
          }
          return true;
        case 'left':
          for (let col = 0; col < pos.col; col++) {
            const idx = pos.row * COLS + col;
            if (!currentMatched.has(idx)) return false;
          }
          return true;
        case 'right':
          for (let col = pos.col + 1; col < COLS; col++) {
            const idx = pos.row * COLS + col;
            if (!currentMatched.has(idx)) return false;
          }
          return true;
        default:
          return false;
      }
    };

    const topEdge1 = { row: -1, col: pos1.col };
    const topEdge2 = { row: -1, col: pos2.col };
    if (canReachEdgeCheck(pos1, 'top', currentMatched) && canReachEdgeCheck(pos2, 'top', currentMatched)) {
      return [pos1, topEdge1, topEdge2, pos2];
    }
    
    const bottomEdge1 = { row: ROWS, col: pos1.col };
    const bottomEdge2 = { row: ROWS, col: pos2.col };
    if (canReachEdgeCheck(pos1, 'bottom', currentMatched) && canReachEdgeCheck(pos2, 'bottom', currentMatched)) {
      return [pos1, bottomEdge1, bottomEdge2, pos2];
    }
    
    const leftEdge1 = { row: pos1.row, col: -1 };
    const leftEdge2 = { row: pos2.row, col: -1 };
    if (canReachEdgeCheck(pos1, 'left', currentMatched) && canReachEdgeCheck(pos2, 'left', currentMatched)) {
      return [pos1, leftEdge1, leftEdge2, pos2];
    }
    
    const rightEdge1 = { row: pos1.row, col: COLS };
    const rightEdge2 = { row: pos2.row, col: COLS };
    if (canReachEdgeCheck(pos1, 'right', currentMatched) && canReachEdgeCheck(pos2, 'right', currentMatched)) {
      return [pos1, rightEdge1, rightEdge2, pos2];
    }
    
    return null;
  };

  // 보드를 섞되 유효한 매칭이 있을 때까지 재시도
  const shuffleBoard = (currentBoard, currentMatched) => {
    let attempts = 0;
    const maxAttempts = 100;
    
    while (attempts < maxAttempts) {
      const shuffled = [...currentBoard];
      const unmatchedIndices = [];
      
      // 매칭되지 않은 타일의 인덱스 수집
      for (let i = 0; i < shuffled.length; i++) {
        if (!currentMatched.has(i)) {
          unmatchedIndices.push(i);
        }
      }
      
      // Fisher-Yates 셔플
      for (let i = unmatchedIndices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const idx1 = unmatchedIndices[i];
        const idx2 = unmatchedIndices[j];
        [shuffled[idx1], shuffled[idx2]] = [shuffled[idx2], shuffled[idx1]];
      }
      
      // 유효한 매칭이 있는지 확인
      if (hasValidMoves(shuffled, currentMatched)) {
        return shuffled;
      }
      
      attempts++;
    }
    
    // 최대 시도 후에도 실패하면 원본 반환
    return currentBoard;
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    // 최고 기록 불러오기
    loadBestTimes();
    
    // 저장된 게임이 있으면 불러오기, 없으면 새 게임 시작
    const loaded = loadGameState();
    if (!loaded) {
      initializeGame();
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* 최고 기록 */}
        {bestTimes.length > 0 && (
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg shadow-lg p-2 mb-2 border-2 border-yellow-300">
            <h2 className="text-sm font-bold text-center text-yellow-700 mb-1.5 flex items-center justify-center gap-1">
              🏆 최고 기록 TOP 3
            </h2>
            <div className="space-y-1">
              {bestTimes.map((record, index) => (
                <div 
                  key={index}
                  className="bg-white rounded px-2 py-1 text-[10px]"
                >
                  <div className="flex items-center justify-between mb-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-yellow-600">
                        {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                      </span>
                      <span className="text-gray-600">{record.date}</span>
                    </div>
                    <span className="font-bold text-green-600">
                      {Math.floor(record.time / 60)}분 {record.time % 60}초
                    </span>
                  </div>
                  <div className="flex items-center justify-end gap-2 text-gray-500">
                    <span>{record.moves}회 이동</span>
                    <span>💡×{record.hintsUsed || 0}</span>
                    <span>🔀×{record.shufflesUsed || 0}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 헤더 */}
        <div className="bg-white rounded-lg shadow-lg p-2 mb-2">
          <h1 className="text-xl font-bold text-center text-blue-600 mb-2">
            🌍 국기 사천성
          </h1>
          
          {/* 점수판 */}
          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="bg-blue-50 rounded p-1">
              <div className="text-[10px] text-gray-600">점수</div>
              <div className="text-base font-bold text-blue-600">{score}</div>
            </div>
            <div className="bg-purple-50 rounded p-1">
              <div className="text-[10px] text-gray-600">이동</div>
              <div className="text-base font-bold text-purple-600">{moves}</div>
            </div>
            <div className="bg-green-50 rounded p-1">
              <div className="text-[10px] text-gray-600 flex items-center justify-center gap-1">
                <Clock size={10} /> 시간
              </div>
              <div className="text-base font-bold text-green-600">{formatTime(time)}</div>
            </div>
          </div>
        </div>

        {/* 게임판 */}
        <div className="bg-white rounded-lg shadow-lg p-1.5 mb-4 relative overflow-visible">
          <div className="grid grid-cols-10 gap-0.5 relative">
            {board.map((tile, idx) => (
              <button
                key={idx}
                onClick={() => handleTileClick(idx)}
                disabled={matched.has(idx)}
                className={`
                  aspect-square rounded flex items-center justify-center p-1
                  transition-all duration-200 transform relative overflow-hidden
                  ${matched.has(idx) 
                    ? 'opacity-0 cursor-not-allowed' 
                    : 'opacity-100 hover:scale-105'
                  }
                  ${selected === idx 
                    ? 'ring-2 ring-yellow-400 scale-110' 
                    : hintPair && hintPair.includes(idx)
                    ? 'ring-2 ring-blue-400 scale-110 animate-pulse'
                    : ''
                  }
                  ${exploding.has(idx) ? 'animate-ping' : ''}
                `}
                style={{
                  ...(hintPair && hintPair.includes(idx) ? {
                    boxShadow: '0 0 20px 5px rgba(59, 130, 246, 0.7)'
                  } : {})
                }}
              >
                {!matched.has(idx) && (
                  <div 
                    className={`w-full h-full rounded ${exploding.has(idx) ? 'animate-bounce' : ''}`}
                    style={{
                      background: getFlagStyle(tile.code).background,
                      border: '1px solid rgba(0,0,0,0.1)'
                    }}
                  />
                )}
              </button>
            ))}
          </div>
          
          {/* SVG 경로 애니메이션 */}
          {animatingPath && (
            <svg 
              className="absolute top-0 left-0 pointer-events-none"
              style={{ 
                width: '100%', 
                height: '100%',
                overflow: 'visible'
              }}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#fbbf24" />
                </linearGradient>
              </defs>
              {animatingPath.map((pos, i) => {
                if (i === animatingPath.length - 1) return null;
                const nextPos = animatingPath[i + 1];
                const cellWidth = 100 / COLS;
                const cellHeight = 100 / ROWS;
                
                // 외곽 경로 좌표 처리 (-1이나 COLS/ROWS 값 처리)
                const getCoord = (val, max, cellSize) => {
                  if (val < 0) return -5; // 왼쪽/위쪽 외곽
                  if (val >= max) return 105; // 오른쪽/아래쪽 외곽
                  return (val + 0.5) * cellSize;
                };
                
                const x1 = getCoord(pos.col, COLS, cellWidth);
                const y1 = getCoord(pos.row, ROWS, cellHeight);
                const x2 = getCoord(nextPos.col, COLS, cellWidth);
                const y2 = getCoord(nextPos.row, ROWS, cellHeight);
                
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="url(#lineGradient)"
                    strokeWidth="0.8"
                    strokeLinecap="round"
                    strokeDasharray="100"
                    strokeDashoffset="100"
                    vectorEffect="non-scaling-stroke"
                    style={{
                      filter: 'drop-shadow(0 0 3px rgba(251, 191, 36, 0.9))',
                      animation: 'drawLine 0.4s ease-out forwards'
                    }}
                  />
                );
              })}
            </svg>
          )}
        </div>

        <style>{`
          @keyframes drawLine {
            to {
              stroke-dashoffset: 0;
            }
          }
          
          @keyframes dashOffset {
            to {
              stroke-dashoffset: -20;
            }
          }
        `}</style>

        {/* 버튼 */}
        <div className="flex gap-1.5 mb-2">
          <button
            onClick={initializeGame}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-1.5 px-3 rounded-lg shadow-lg transition-colors flex items-center justify-center gap-1.5 text-xs"
          >
            <RotateCcw size={14} />
            새 게임
          </button>
          <button
            onClick={() => {
              const shuffled = shuffleBoard(board, matched);
              setBoard(shuffled);
              setSelected(null);
              setHintPair(null);
              setShufflesUsed(shufflesUsed + 1);
            }}
            disabled={!isPlaying || gameWon}
            className={`flex-1 font-bold py-1.5 px-3 rounded-lg shadow-lg transition-colors flex items-center justify-center gap-1.5 text-xs
              ${isPlaying && !gameWon
                ? 'bg-purple-500 hover:bg-purple-600 text-white cursor-pointer'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
          >
            <Shuffle size={14} />
            섞기 ({shufflesUsed})
          </button>
          <button
            onClick={showHint}
            disabled={!isPlaying || gameWon}
            className={`flex-1 font-bold py-1.5 px-3 rounded-lg shadow-lg transition-colors flex items-center justify-center gap-1.5 text-xs
              ${isPlaying && !gameWon
                ? 'bg-cyan-500 hover:bg-cyan-600 text-white cursor-pointer'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
          >
            💡 힌트 ({hintsUsed})
          </button>
        </div>

        {/* 승리 메시지 */}
        {gameWon && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-sm mx-4 text-center animate-bounce">
              <Trophy size={48} className="mx-auto text-yellow-500 mb-3" />
              <h2 className="text-2xl font-bold text-gray-800 mb-2">축하합니다! 🎉</h2>
              {bestTimes.length > 0 && bestTimes[0].time === time && (
                <p className="text-lg font-bold text-yellow-600 mb-2">🏆 신기록 달성! 🏆</p>
              )}
              <p className="text-gray-600 mb-3 text-sm">
                {moves}번의 이동으로 {formatTime(time)}에 완료했습니다!
              </p>
              <p className="text-xl font-bold text-blue-600 mb-4">
                점수: {score}점
              </p>
              <button
                onClick={initializeGame}
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg shadow-lg transition-colors"
              >
                다시 하기
              </button>
            </div>
          </div>
        )}

        {/* 게임 설명 */}
        <div className="bg-white rounded-lg shadow-lg p-2 mt-2">
          <h3 className="font-bold text-gray-700 mb-1.5 text-xs">게임 방법</h3>
          <ul className="text-[10px] text-gray-600 space-y-0.5">
            <li>• 같은 국기 2개를 선택하여 매칭하세요</li>
            <li>• 경로는 최대 2번까지 꺾을 수 있습니다</li>
            <li>• 게임판 외곽(가장자리)을 통해서도 연결 가능합니다</li>
            <li>• 💡 힌트와 🔀 섞기는 무제한 사용 가능합니다</li>
            <li>• 사용 횟수가 최고 기록에 표시됩니다</li>
            <li>• 모든 타일을 제거하면 승리합니다!</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FlagShisenSho;