const content = {
  brand: '리얼리뷰',
  navigation: {
    label: '주요 메뉴',
    links: [
      { href: '#movies', label: '영화 찾기' },
      { href: '#review-info', label: '리뷰 작성 안내' },
      { href: '#faq', label: '자주 묻는 질문' },
    ],
    cta: '영화 선택하기',
  },
  hero: {
    eyebrow: 'REAL MOVIEGOERS. REAL REVIEWS.',
    title: '리뷰할 영화를\n선택하세요',
    description:
      '바이럴과 평점 테러 대신, 실제 관람객의 리뷰를 만나보세요. 보고 싶은 영화를 찾고 솔직한 감상을 남겨보세요.',
    cta: '영화 둘러보기',
    note: '티켓으로 인증된 관람객의 이야기',
    artLabel: '노을빛 산과 별이 담긴 영화 포스터 그래픽',
    posterKicker: 'A STORY THAT STAYS',
    posterTitle: '여름의\n끝에서',
    artCaption: '오늘, 당신의 한 편을 기록하세요',
    artIndex: 'FILM / 001',
    ratingLabel: '별 다섯 개',
    reviewQuote: '엔딩 크레딧이 올라가도 한참을 앉아 있었어요.',
    reviewByline: '실관람객의 한 줄 리뷰',
  },
  moviesSection: {
    eyebrow: 'FIND YOUR NEXT STORY',
    title: '어떤 영화의 리뷰를 남길까요?',
    description: '영화를 선택하고, 티켓 인증 후 관람한 감상을 작성해보세요.',
    countLabel: '편의 영화',
    searchPlaceholder: '영화 제목을 검색하세요',
    searchLabel: '영화 제목 검색',
    releasedFilter: '개봉작',
    reviewAction: '리뷰 쓰기',
    emptyMessage: '검색 결과가 없어요. 다른 영화 제목으로 찾아보세요.',
  },
  movies: [
    {
      title: '파묘',
      releaseDate: '2024.02.22 개봉',
      released: true,
      posterClass: 'poster-earth',
    },
    {
      title: '듄: 파트 2',
      releaseDate: '2024.02.28 개봉',
      released: true,
      posterClass: 'poster-desert',
    },
    {
      title: '인사이드 아웃 2',
      releaseDate: '2024.06.12 개봉',
      released: true,
      posterClass: 'poster-feeling',
    },
    {
      title: '베테랑 2',
      releaseDate: '2024.09.13 개봉',
      released: true,
      posterClass: 'poster-night',
    },
    {
      title: '대도시의 사랑법',
      releaseDate: '2024.10.01 개봉',
      released: true,
      posterClass: 'poster-city',
    },
    {
      title: '위키드',
      releaseDate: '2024.11.20 개봉',
      released: true,
      posterClass: 'poster-wicked',
    },
  ],
  reviewScreen: {
    eyebrow: 'WRITE YOUR STORY',
    title: '당신의 감상을\n들려주세요',
    description: '좋았던 장면과 오래 남은 생각을 솔직하게 적어주세요.',
    back: '영화 목록으로 돌아가기',
    movieLabel: '리뷰할 영화',
    ratingLabel: '이 영화는 어땠나요?',
    ratingAriaPrefix: '별점',
    ratingUnit: '점',
    ratingHelp: '0.5점 단위로 별점을 선택해주세요.',
    spoilerLabel: '스포일러가 있나요?',
    spoilerHelp: '리뷰에 결말이나 주요 내용이 포함되어 있는지 선택해주세요.',
    spoilerOptions: [
      { value: 'included', label: '포함' },
      { value: 'not-included', label: '미포함' },
    ],
    reviewLabel: '관람 리뷰',
    reviewPlaceholder: '관람 후 느낀 점을 자유롭게 적어주세요.',
    ticketTitle: '티켓 인증',
    ticketDescription:
      '실제 관람을 확인할 수 있도록 모바일 티켓 또는 종이 티켓 이미지를 준비해주세요.',
    ticketUploadLabel: '티켓 이미지 선택',
    submitNote: '리뷰는 티켓 인증을 완료한 뒤 등록할 수 있어요.',
    submitButton: '리뷰 등록',
    submitUnavailable: '리뷰 등록 기능은 아직 연결되지 않았어요.',
  },
  guide: {
    eyebrow: 'A REVIEW YOU CAN TRUST',
    title: '티켓 인증으로\n리뷰를 더 믿을 수 있게',
    description: '실제 관람을 인증한 관객만 리뷰를 작성할 수 있어요.',
    selectedLabel: '선택한 영화',
    changeMovie: '영화 다시 선택',
    steps: [
      {
        title: '리뷰할 영화 선택',
        description: '보고 난 영화 한 편을 골라주세요.',
        symbol: '01',
      },
      {
        title: '티켓 인증',
        description: '모바일 티켓 또는 종이 티켓을 준비해주세요.',
        symbol: '02',
      },
      {
        title: '솔직한 리뷰 작성',
        description: '좋았던 점도 아쉬웠던 점도 편하게 남겨주세요.',
        symbol: '03',
      },
    ],
  },
  faq: {
    eyebrow: 'GOOD TO KNOW',
    title: '자주 묻는 질문',
    description: '리얼리뷰가 처음이라면 먼저 확인해보세요.',
    items: [
      {
        question: '리뷰를 쓰려면 티켓 인증이 필요한가요?',
        answer:
          '네. 실제 관람객의 리뷰를 모으기 위해 모바일 티켓 또는 종이 티켓 인증 후 작성할 수 있어요.',
      },
      {
        question: '어떤 영화를 선택할 수 있나요?',
        answer: '페이지에 표시된 영화 중에서 선택할 수 있어요.',
      },
      {
        question: '영화를 선택하면 바로 리뷰를 쓸 수 있나요?',
        answer:
          '영화를 선택한 뒤 티켓 인증을 완료하면 리뷰를 작성할 수 있어요.',
      },
    ],
  },
  footer: {
    tagline: '영화를 본 사람들의 진짜 이야기.',
    copyright: '© REAL REVIEW',
  },
}

export default content
