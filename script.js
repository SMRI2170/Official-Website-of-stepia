const translations = {
    en: {
        heroTitle: "Walk to Win.<br>Step into the Utopia.",
        heroDesc: "Turn your daily steps into a competitive game. Join the league, track your progress, and level up your life.",
        feature1Title: "Weekly Leagues",
        feature1Desc: "Compete with 30 players worldwide. Finish in the top 7 to promote to the next tier.",
        feature2Title: "Tokaido Journey",
        feature2Desc: "Track your lifetime steps along the historic route from Nihonbashi to Kyoto.",
        feature3Title: "Privacy First",
        feature3Desc: "Your health data stays secure. We only sync what's needed for the leaderboard.",
        galleryTitle: "Experience STEPIA",
        screen1Name: "Home",
        screen2Name: "League",
        screen3Name: "Analytics",
        screen4Name: "Profile",
        faqTitle: "Frequently Asked Questions",
        faq1Q: "How do I join a league?",
        faq1A: "Just walk! Once you have basic activity and sign in, you'll be automatically matched into a room with 29 others of similar skill level.",
        faq2Q: "Is the step count real-time?",
        faq2A: "Yes, the app syncs with Apple Health or Google Health Connect every few seconds while open to ensure your rank is always up to date.",
        faq3Q: "Can I use it for free?",
        faq3A: "Absolutely. The core league and journey features are free. Pro and Premium plans offer extra motivation and ad-free experience.",
        premiumTitle: "Unlock STEPIA Pro",
        premiumDesc: "Get 1.2x EXP boost, exclusive badges, and an ad-free experience.",
        premiumBtn: "Start 7 Days Free Trial",
        linkPrivacy: "Privacy Policy",
        linkTerms: "Terms of Service",
        linkContact: "Contact Us",
        privacyTitle: "Privacy Policy",
        privacyBody: `
            <h2>1. Information We Collect</h2>
            <p>STEPIA collects step count, distance, and calories data from Apple Health (HealthKit) or Google Health Connect. We also collect basic profile information like your username and avatar emoji.</p>
            <h2>2. How We Use Information</h2>
            <p>Your health data is used to calculate your rank in the weekly leagues and track your progress in the Tokaido Journey. Step counts are shared anonymously on the leaderboard.</p>
            <h2>3. Data Security</h2>
            <p>We do not sell your health data to third parties. Data is synced to Firebase with secure rules ensuring only you can access your detailed history.</p>
        `,
        termsTitle: "Terms of Service",
        termsBody: `
            <h2>1. Acceptance of Terms</h2>
            <p>By using STEPIA, you agree to these terms. If you do not agree, please do not use the app.</p>
            <h2>2. Fair Play</h2>
            <p>Users must not use external tools or methods to spoof step counts. Cheating may result in permanent ban from the leagues.</p>
            <h2>3. Subscriptions</h2>
            <p>Pro and Premium plans are billed monthly and renew automatically unless cancelled via your App Store or Play Store settings.</p>
        `
    },
    ja: {
        heroTitle: "歩いて勝つ。<br>ユートピアへの一歩。",
        heroDesc: "毎日の歩数を対戦ゲームに変えましょう。リーグに参加し、進捗を記録し、生活をレベルアップさせましょう。",
        feature1Title: "週間リーグ戦",
        feature1Desc: "世界中の30人のプレイヤーと競い合います。上位7位に入って次のティアへ昇格しましょう。",
        feature2Title: "東海道の旅",
        feature2Desc: "日本橋から京都までの歴史的なルートに沿って、これまでの歩数を記録します。",
        feature3Title: "プライバシー第一",
        feature3Desc: "あなたの健康データは安全に保たれます。ランキングに必要な情報だけを同期します。",
        galleryTitle: "アプリを体験する",
        screen1Name: "ホーム",
        screen2Name: "リーグ",
        screen3Name: "分析",
        screen4Name: "プロフィール",
        faqTitle: "よくある質問",
        faq1Q: "リーグにはどうやって参加しますか？",
        faq1A: "歩くだけです！ログインして活動が検知されると、同じレベルの他の29人のユーザーと自動的にマッチングされます。",
        faq2Q: "歩数はリアルタイムですか？",
        faq2A: "はい、アプリを開いている間、Apple HealthやGoogle Health Connectと数秒おきに同期し、常に最新の順位が表示されます。",
        faq3Q: "無料で使えますか？",
        faq3A: "もちろんです。主要なリーグ機能や旅の機能は無料で利用できます。Pro/Premiumプランでは、広告なしの体験や追加の特典が提供されます。",
        premiumTitle: "STEPIA Pro を解放",
        premiumDesc: "経験値1.2倍ブースト、限定バッジ、広告なしの快適な体験を手に入れましょう。",
        premiumBtn: "7日間の無料体験を始める",
        linkPrivacy: "プライバシーポリシー",
        linkTerms: "利用規約",
        linkContact: "お問い合わせ",
        privacyTitle: "プライバシーポリシー",
        privacyBody: `
            <h2>1. 収集する情報</h2>
            <p>STEPIAは、Apple Health (HealthKit) または Google Health Connect から歩数、距離、カロリーのデータを取得します。また、ユーザー名やアバター絵文字などの基本情報を収集します。</p>
            <h2>2. 情報の利用目的</h2>
            <p>健康データは、週間リーグのランキング算出や「東海道の旅」の進捗管理に使用されます。歩数はリーダーボード上で匿名で公開されます。</p>
            <h2>3. データの安全性</h2>
            <p>当社は健康データを第三者に販売することはありません。データは厳格なルールのもとFirebaseに同期され、詳細な履歴は本人以外アクセスできません。</p>
        `,
        termsTitle: "利用規約",
        termsBody: `
            <h2>1. 規約への同意</h2>
            <p>STEPIAを利用することで、本規約に同意したことになります。同意できない場合は、利用をお控えください。</p>
            <h2>2. フェアプレイ</h2>
            <p>歩数を偽装する外部ツールや方法を使用しないでください。不正行為が発覚した場合、リーグへの参加を永久に停止することがあります。</p>
            <h2>3. サブスクリプション</h2>
            <p>ProおよびPremiumプランは月単位で課金され、ストアの設定で解約しない限り自動的に更新されます。</p>
        `
    },
    ko: {
        heroTitle: "걸어서 승리하세요.<br>유토피아로 향하는 발걸음.",
        heroDesc: "매일의 걸음 수를 경쟁 게임으로 바꾸세요. 리그에 참여하고, 진행 상황을 추적하고, 삶의 레벨을 높이세요.",
        feature1Title: "주간 리그",
        feature1Desc: "전 세계 30명의 플레이어와 경쟁하세요. 상위 7위 안에 들어 다음 티어로 승급하세요.",
        feature2Title: "도카이도 여정",
        feature2Desc: "니혼바시에서 교토까지 이어지는 역사적인 경로를 따라 평생 걸음 수를 추적하세요.",
        feature3Title: "개인정보 최우선",
        feature3Desc: "건강 데이터는 안전하게 유지됩니다. 리더보드에 필요한 정보만 동기화합니다.",
        galleryTitle: "STEPIA 경험하기",
        screen1Name: "홈",
        screen2Name: "리그",
        screen3Name: "분석",
        screen4Name: "프로필",
        faqTitle: "자주 묻는 질문",
        faq1Q: "리그에 어떻게 참여하나요?",
        faq1A: "그냥 걸으세요! 로그인 후 활동이 감지되면 비슷한 실력의 29명과 함께 자동으로 매칭됩니다.",
        faq2Q: "걸음 수는 실시간인가요?",
        faq2A: "네, 앱이 열려 있는 동안 Apple Health 또는 Google Health Connect와 몇 초마다 동기화되어 순위가 항상 최신 상태로 유지됩니다.",
        faq3Q: "무료로 사용할 수 있나요?",
        faq3A: "물론입니다. 핵심 리그 및 여정 기능은 무료입니다. Pro 및 Premium 플랜은 추가 동기부여와 광고 없는 환경을 제공합니다.",
        premiumTitle: "STEPIA Pro 잠금 해제",
        premiumDesc: "1.2배 경험치 부스트, 독점 배지, 광고 없는 환경을 경험하세요.",
        premiumBtn: "7일 무료 평가판 시작",
        linkPrivacy: "개인정보 처리방침",
        linkTerms: "이용 약관",
        linkContact: "문의하기",
        privacyTitle: "개인정보 처리방침",
        privacyBody: `
            <h2>1. 수집하는 정보</h2>
            <p>STEPIA는 Apple Health (HealthKit) 또는 Google Health Connect에서 걸음 수, 거리 및 칼로리 데이터를 수집합니다. 또한 사용자 이름 및 아바타 이모지와 같은 기본 프로필 정보를 수집합니다.</p>
            <h2>2. 정보 사용 방법</h2>
            <p>건강 데이터는 주간 리그 순위 계산 및 도카이도 여정 진행 상황 추적에 사용됩니다. 걸음 수는 리더보드에 익명으로 공유됩니다.</p>
            <h2>3. 데이터 보안</h2>
            <p>당사는 귀하의 건강 데이터를 제3자에게 판매하지 않습니다. 데이터는 안전한 규칙에 따라 Firebase와 동기화되며 본인만 상세 내역에 접근할 수 있습니다.</p>
        `,
        termsTitle: "이용 약관",
        termsBody: `
            <h2>1. 약관의 수락</h2>
            <p>STEPIA를 사용함으로써 귀하는 본 약관에 동의하게 됩니다. 동의하지 않는 경우 앱을 사용하지 마십시오.</p>
            <h2>2. 페어플레이</h2>
            <p>사용자는 걸음 수를 조작하기 위해 외부 도구나 방법을 사용해서는 안 됩니다. 부정행위 시 리그 참여가 영구적으로 제한될 수 있습니다.</p>
            <h2>3. 구독</h2>
            <p>Pro 및 Premium 플랜은 매월 청구되며 앱 스토어 설정을 통해 취소하지 않는 한 자동으로 갱신됩니다.</p>
        `
    }
};

function changeLanguage(lang) {
    const t = translations[lang];
    if (!t) return;

    // Elements present on Home
    const heroTitle = document.getElementById('heroTitle');
    if (heroTitle) heroTitle.innerHTML = t.heroTitle;
    
    const heroDesc = document.getElementById('heroDesc');
    if (heroDesc) heroDesc.innerText = t.heroDesc;
    
    const f1T = document.getElementById('feature1Title');
    if (f1T) f1T.innerText = t.feature1Title;
    const f1D = document.getElementById('feature1Desc');
    if (f1D) f1D.innerText = t.feature1Desc;
    
    const f2T = document.getElementById('feature2Title');
    if (f2T) f2T.innerText = t.feature2Title;
    const f2D = document.getElementById('feature2Desc');
    if (f2D) f2D.innerText = t.feature2Desc;
    
    const f3T = document.getElementById('feature3Title');
    if (f3T) f3T.innerText = t.feature3Title;
    const f3D = document.getElementById('feature3Desc');
    if (f3D) f3D.innerText = t.feature3Desc;

    const gT = document.getElementById('galleryTitle');
    if (gT) gT.innerText = t.galleryTitle;
    const s1N = document.getElementById('screen1Name');
    if (s1N) s1N.innerText = t.screen1Name;
    const s2N = document.getElementById('screen2Name');
    if (s2N) s2N.innerText = t.screen2Name;
    const s3N = document.getElementById('screen3Name');
    if (s3N) s3N.innerText = t.screen3Name;
    const s4N = document.getElementById('screen4Name');
    if (s4N) s4N.innerText = t.screen4Name;

    const faqT = document.getElementById('faqTitle');
    if (faqT) faqT.innerText = t.faqTitle;
    const f1Q = document.getElementById('faq1Q');
    if (f1Q) f1Q.innerText = t.faq1Q;
    const f1A = document.getElementById('faq1A');
    if (f1A) f1A.innerText = t.faq1A;
    const f2Q = document.getElementById('faq2Q');
    if (f2Q) f2Q.innerText = t.faq2Q;
    const f2A = document.getElementById('faq2A');
    if (f2A) f2A.innerText = t.faq2A;
    const f3Q = document.getElementById('faq3Q');
    if (f3Q) f3Q.innerText = t.faq3Q;
    const f3A = document.getElementById('faq3A');
    if (f3A) f3A.innerText = t.faq3A;
    
    const pT = document.getElementById('premiumTitle');
    if (pT) pT.innerText = t.premiumTitle;
    const pD = document.getElementById('premiumDesc');
    if (pD) pD.innerText = t.premiumDesc;
    const pB = document.getElementById('premiumBtn');
    if (pB) pB.innerText = t.premiumBtn;

    const lP = document.getElementById('linkPrivacy');
    if (lP) lP.innerText = t.linkPrivacy;
    const lT = document.getElementById('linkTerms');
    if (lT) lT.innerText = t.linkTerms;
    const lC = document.getElementById('linkContact');
    if (lC) lC.innerText = t.linkContact;

    // Elements present on Privacy Page
    const privT = document.getElementById('privacyTitle');
    if (privT) privT.innerText = t.privacyTitle;
    const privB = document.getElementById('privacyBody');
    if (privB) privB.innerHTML = t.privacyBody;

    // Elements present on Terms Page
    const termT = document.getElementById('termsTitle');
    if (termT) termT.innerText = t.termsTitle;
    const termB = document.getElementById('termsBody');
    if (termB) termB.innerHTML = t.termsBody;

    // Save preference
    localStorage.setItem('stepia_lang', lang);
}

// Auto-detect language on load
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('stepia_lang');
    const browserLang = navigator.language.split('-')[0];
    const defaultLang = savedLang || (translations[browserLang] ? browserLang : 'en');
    
    document.getElementById('languageSelect').value = defaultLang;
    changeLanguage(defaultLang);
});
