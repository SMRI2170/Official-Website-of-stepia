// ─── Legal Content ────────────────────────────────────────────────────────────

const legalContent = {
  en: {
    privacyTitle: "Privacy Policy",
    privacyBody: `
      <p><em>Last updated: January 2026</em></p>
      <h2>1. Introduction</h2>
      <p>STEPIA ("we", "our", or "us"), operated by Shivio, respects your privacy. This policy explains how we collect, use, and protect your information when you use the STEPIA mobile application.</p>
      <h2>2. Information We Collect</h2>
      <ul>
        <li><strong>Health & Fitness Data:</strong> Step count, distance walked, and calories burned, sourced from Apple HealthKit (iOS) or Google Health Connect (Android) with your explicit permission.</li>
        <li><strong>Account Information:</strong> Email address, username, and avatar emoji chosen during registration.</li>
        <li><strong>Profile Data:</strong> Gender, age group, daily step goal, league level, and streak count.</li>
        <li><strong>Usage Data:</strong> App interactions and feature usage for improving the service.</li>
      </ul>
      <h2>3. How We Use Your Information</h2>
      <ul>
        <li>Calculate and display your weekly league ranking.</li>
        <li>Track your lifetime progress in the virtual journey feature.</li>
        <li>Send push notifications about league results and daily reminders (with your permission).</li>
        <li>Manage your subscription through RevenueCat.</li>
        <li>Improve app performance and user experience.</li>
      </ul>
      <h2>4. Third-Party Services</h2>
      <ul>
        <li><strong>Firebase (Google):</strong> Authentication and cloud data storage. <a href="https://firebase.google.com/support/privacy" target="_blank">Firebase Privacy Policy</a></li>
        <li><strong>RevenueCat:</strong> In-app purchase and subscription management. <a href="https://www.revenuecat.com/privacy" target="_blank">RevenueCat Privacy Policy</a></li>
        <li><strong>Apple HealthKit / Google Health Connect:</strong> Your health data is read locally on your device and synced only as aggregate step counts.</li>
      </ul>
      <h2>5. Data Sharing</h2>
      <p>We do not sell your personal or health data to third parties. Step counts are shared anonymously on public leaderboards. Your detailed health history is accessible only to you.</p>
      <h2>6. Data Retention</h2>
      <p>Your data is retained as long as your account is active. You may delete your account at any time from the Profile screen, which permanently removes all associated data from our servers.</p>
      <h2>7. Your Rights</h2>
      <p>Depending on your region, you may have the right to access, correct, or delete your data. EU/EEA users have rights under GDPR. To exercise any rights, contact us at <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a>.</p>
      <h2>8. Children's Privacy</h2>
      <p>STEPIA is not intended for users under 13 years of age. We do not knowingly collect data from children under 13.</p>
      <h2>9. Changes to This Policy</h2>
      <p>We may update this policy periodically. Continued use of the app after changes constitutes acceptance of the revised policy.</p>
      <h2>10. Contact Us</h2>
      <p>For any privacy-related questions: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `,
    termsTitle: "Terms of Service",
    termsBody: `
      <p><em>Last updated: January 2026</em></p>
      <h2>1. Acceptance of Terms</h2>
      <p>By downloading or using STEPIA, you agree to these Terms of Service. If you do not agree, please do not use the app.</p>
      <h2>2. Eligibility</h2>
      <p>You must be at least 13 years old to use STEPIA. By using the app, you confirm you meet this age requirement.</p>
      <h2>3. User Accounts</h2>
      <p>You are responsible for maintaining the confidentiality of your account credentials. You agree to provide accurate information and notify us promptly of any unauthorized use.</p>
      <h2>4. Health Data & Permissions</h2>
      <p>STEPIA requests access to your device's health data solely to track steps for league rankings. You may revoke this permission at any time in your device settings, which will suspend league participation.</p>
      <h2>5. Subscriptions & Payments</h2>
      <ul>
        <li>Pro and Premium plans are billed monthly or annually.</li>
        <li>Subscriptions auto-renew unless cancelled at least 24 hours before the renewal date via App Store or Google Play settings.</li>
        <li>Free trials automatically convert to paid subscriptions unless cancelled before the trial ends.</li>
        <li>Refunds are handled according to Apple App Store or Google Play refund policies.</li>
      </ul>
      <h2>6. Fair Play Policy</h2>
      <p>You must not use any external tools, emulators, or methods to artificially inflate step counts. Violations may result in immediate and permanent suspension from leagues and the app.</p>
      <h2>7. Intellectual Property</h2>
      <p>All content, design, and trademarks within STEPIA are owned by Shivio. You may not reproduce, distribute, or create derivative works without written permission.</p>
      <h2>8. Disclaimer of Warranties</h2>
      <p>STEPIA is provided "as is" without warranties of any kind. We do not guarantee uninterrupted service, accuracy of step counts, or fitness outcomes.</p>
      <h2>9. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, Shivio shall not be liable for any indirect, incidental, or consequential damages arising from your use of the app.</p>
      <h2>10. Changes to Terms</h2>
      <p>We reserve the right to modify these terms at any time. Continued use after changes constitutes acceptance.</p>
      <h2>11. Contact Us</h2>
      <p>Questions about these terms: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `
  },

  ja: {
    privacyTitle: "プライバシーポリシー",
    privacyBody: `
      <p><em>最終更新日：2026年1月</em></p>
      <h2>1. はじめに</h2>
      <p>Shivioが運営するSTEPIA（以下「当社」）は、お客様のプライバシーを尊重します。本ポリシーでは、STEPIAモバイルアプリのご利用時に収集する情報の取り扱いについて説明します。</p>
      <h2>2. 収集する情報</h2>
      <ul>
        <li><strong>健康・フィットネスデータ：</strong>お客様の明示的な許可のもと、Apple HealthKit（iOS）またはGoogle Health Connect（Android）から取得する歩数、歩行距離、消費カロリー。</li>
        <li><strong>アカウント情報：</strong>登録時に設定されたメールアドレス、ユーザー名、アバター絵文字。</li>
        <li><strong>プロフィールデータ：</strong>性別、年齢層、1日の歩数目標、リーグレベル、連続記録数。</li>
        <li><strong>利用データ：</strong>サービス改善のためのアプリ操作履歴。</li>
      </ul>
      <h2>3. 情報の利用目的</h2>
      <ul>
        <li>週間リーグランキングの算出と表示。</li>
        <li>バーチャル旅路機能における累計進捗の記録。</li>
        <li>リーグ結果や日々のリマインダーに関するプッシュ通知の送信（許可した場合）。</li>
        <li>RevenueCatを通じたサブスクリプション管理。</li>
        <li>アプリのパフォーマンス改善とユーザーエクスペリエンスの向上。</li>
      </ul>
      <h2>4. 第三者サービス</h2>
      <ul>
        <li><strong>Firebase（Google）：</strong>認証およびクラウドデータストレージ。</li>
        <li><strong>RevenueCat：</strong>アプリ内購入およびサブスクリプション管理。</li>
        <li><strong>Apple HealthKit / Google Health Connect：</strong>健康データはデバイス上でローカルに読み取られ、集計された歩数のみが同期されます。</li>
      </ul>
      <h2>5. データの共有</h2>
      <p>当社はお客様の個人情報や健康データを第三者に販売することはありません。歩数はリーダーボード上で匿名で公開されます。詳細な健康履歴はご本人のみアクセス可能です。</p>
      <h2>6. データの保存期間</h2>
      <p>データはアカウントが有効な間保存されます。プロフィール画面からいつでもアカウントを削除でき、関連するすべてのデータがサーバーから完全に削除されます。</p>
      <h2>7. お客様の権利</h2>
      <p>お客様はご自身のデータへのアクセス、修正、削除を要求する権利を有します。<a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a> までお問い合わせください。</p>
      <h2>8. 児童のプライバシー</h2>
      <p>STEPIAは13歳未満のユーザーを対象としていません。13歳未満の方のデータを故意に収集することはありません。</p>
      <h2>9. ポリシーの変更</h2>
      <p>本ポリシーは随時更新される場合があります。変更後も引き続きアプリを利用された場合、改訂されたポリシーに同意したものとみなされます。</p>
      <h2>10. お問い合わせ</h2>
      <p>プライバシーに関するご質問：<a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `,
    termsTitle: "利用規約",
    termsBody: `
      <p><em>最終更新日：2026年1月</em></p>
      <h2>1. 規約への同意</h2>
      <p>STEPIAをダウンロードまたは使用することで、本利用規約に同意したことになります。同意できない場合は、アプリを使用しないでください。</p>
      <h2>2. 利用資格</h2>
      <p>STEPIAをご利用いただくには13歳以上である必要があります。</p>
      <h2>3. ユーザーアカウント</h2>
      <p>アカウントの認証情報の機密性を維持する責任はお客様にあります。正確な情報の提供と、不正使用の発見時の速やかな報告に同意していただきます。</p>
      <h2>4. 健康データと権限</h2>
      <p>STEPIAは、リーグランキングの歩数計測のみを目的として健康データへのアクセスを要求します。デバイスの設定からいつでも権限を取り消すことができます（その場合、リーグへの参加が停止されます）。</p>
      <h2>5. サブスクリプションと支払い</h2>
      <ul>
        <li>ProおよびPremiumプランは月次または年次で課金されます。</li>
        <li>更新日の24時間前までにApp StoreまたはGoogle Playでキャンセルしない限り、自動的に更新されます。</li>
        <li>無料トライアルはキャンセルされない場合、トライアル終了後に自動的に有料サブスクリプションに移行します。</li>
        <li>返金はApple App StoreまたはGoogle Playの返金ポリシーに従います。</li>
      </ul>
      <h2>6. フェアプレイポリシー</h2>
      <p>外部ツール、エミュレーター、その他の方法を使用して歩数を不正に増加させることを禁止します。違反が発覚した場合、リーグおよびアプリから即座に永久停止される場合があります。</p>
      <h2>7. 知的財産</h2>
      <p>STEPIA内のすべてのコンテンツ、デザイン、商標はShivioが所有します。書面による許可なく複製・配布・二次的著作物の作成はできません。</p>
      <h2>8. 保証の免責</h2>
      <p>STEPIAは「現状のまま」提供されます。継続的なサービス、歩数の正確性、またはフィットネス成果について保証するものではありません。</p>
      <h2>9. 責任の制限</h2>
      <p>法律で許容される最大限の範囲において、Shivioはアプリの使用から生じる間接的・付随的・結果的損害について責任を負いません。</p>
      <h2>10. 規約の変更</h2>
      <p>当社はいつでも本規約を変更する権利を留保します。変更後も引き続き使用された場合、変更に同意したものとみなされます。</p>
      <h2>11. お問い合わせ</h2>
      <p>規約に関するご質問：<a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `
  },

  ko: {
    privacyTitle: "개인정보 처리방침",
    privacyBody: `
      <p><em>최종 업데이트: 2026년 1월</em></p>
      <h2>1. 소개</h2>
      <p>Shivio가 운영하는 STEPIA(이하 "당사")는 귀하의 개인정보를 존중합니다. 본 방침은 STEPIA 모바일 앱 이용 시 수집하는 정보의 처리 방법을 설명합니다.</p>
      <h2>2. 수집하는 정보</h2>
      <ul>
        <li><strong>건강 및 피트니스 데이터:</strong> 귀하의 명시적 동의 하에 Apple HealthKit(iOS) 또는 Google Health Connect(Android)에서 수집하는 걸음 수, 이동 거리, 소모 칼로리.</li>
        <li><strong>계정 정보:</strong> 이메일 주소, 사용자 이름, 아바타 이모지.</li>
        <li><strong>프로필 데이터:</strong> 성별, 연령대, 일일 걸음 목표, 리그 레벨, 연속 기록.</li>
        <li><strong>이용 데이터:</strong> 서비스 개선을 위한 앱 상호작용 데이터.</li>
      </ul>
      <h2>3. 정보 이용 목적</h2>
      <ul>
        <li>주간 리그 순위 산출 및 표시.</li>
        <li>가상 여정 기능의 누적 진행 상황 추적.</li>
        <li>리그 결과 및 일일 알림 푸시 알림 전송(허용 시).</li>
        <li>RevenueCat을 통한 구독 관리.</li>
        <li>앱 성능 개선 및 사용자 경험 향상.</li>
      </ul>
      <h2>4. 제3자 서비스</h2>
      <ul>
        <li><strong>Firebase(Google):</strong> 인증 및 클라우드 데이터 저장.</li>
        <li><strong>RevenueCat:</strong> 인앱 구매 및 구독 관리.</li>
        <li><strong>Apple HealthKit / Google Health Connect:</strong> 건강 데이터는 기기에서 로컬로 읽히며 집계된 걸음 수만 동기화됩니다.</li>
      </ul>
      <h2>5. 데이터 공유</h2>
      <p>당사는 귀하의 개인 정보 또는 건강 데이터를 제3자에게 판매하지 않습니다. 걸음 수는 리더보드에 익명으로 공유됩니다.</p>
      <h2>6. 데이터 보존</h2>
      <p>데이터는 계정이 활성 상태인 동안 보존됩니다. 프로필 화면에서 언제든지 계정을 삭제할 수 있으며, 모든 관련 데이터가 서버에서 영구적으로 삭제됩니다.</p>
      <h2>7. 귀하의 권리</h2>
      <p>귀하는 자신의 데이터에 대한 접근, 수정, 삭제를 요청할 권리가 있습니다. <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a>으로 문의하세요.</p>
      <h2>8. 아동 개인정보</h2>
      <p>STEPIA는 13세 미만 사용자를 대상으로 하지 않습니다. 당사는 13세 미만 아동의 데이터를 의도적으로 수집하지 않습니다.</p>
      <h2>9. 방침 변경</h2>
      <p>본 방침은 주기적으로 업데이트될 수 있습니다. 변경 후 앱을 계속 이용하면 개정된 방침에 동의한 것으로 간주됩니다.</p>
      <h2>10. 문의</h2>
      <p>개인정보 관련 문의: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `,
    termsTitle: "이용 약관",
    termsBody: `
      <p><em>최종 업데이트: 2026년 1월</em></p>
      <h2>1. 약관 동의</h2>
      <p>STEPIA를 다운로드하거나 사용함으로써 본 이용 약관에 동의하게 됩니다.</p>
      <h2>2. 이용 자격</h2>
      <p>STEPIA를 이용하려면 만 13세 이상이어야 합니다.</p>
      <h2>3. 사용자 계정</h2>
      <p>귀하는 계정 자격 증명의 기밀성 유지에 책임이 있습니다. 정확한 정보 제공 및 무단 사용 발견 시 즉각 신고에 동의합니다.</p>
      <h2>4. 건강 데이터 및 권한</h2>
      <p>STEPIA는 리그 순위를 위한 걸음 수 추적 목적으로만 건강 데이터 접근을 요청합니다. 기기 설정에서 언제든지 권한을 취소할 수 있습니다.</p>
      <h2>5. 구독 및 결제</h2>
      <ul>
        <li>Pro 및 Premium 요금제는 월별 또는 연간으로 청구됩니다.</li>
        <li>갱신일 24시간 전까지 취소하지 않으면 자동 갱신됩니다.</li>
        <li>무료 체험판은 종료 전 취소하지 않으면 유료 구독으로 전환됩니다.</li>
        <li>환불은 Apple App Store 또는 Google Play 환불 정책을 따릅니다.</li>
      </ul>
      <h2>6. 페어플레이 정책</h2>
      <p>외부 도구 또는 기타 방법으로 걸음 수를 인위적으로 늘리는 행위를 금지합니다. 위반 시 리그 및 앱에서 즉시 영구 차단될 수 있습니다.</p>
      <h2>7. 지식 재산권</h2>
      <p>STEPIA 내의 모든 콘텐츠, 디자인 및 상표는 Shivio가 소유합니다.</p>
      <h2>8. 보증 부인</h2>
      <p>STEPIA는 "있는 그대로" 제공됩니다. 서비스 연속성, 걸음 수 정확성, 피트니스 결과를 보증하지 않습니다.</p>
      <h2>9. 책임 제한</h2>
      <p>법이 허용하는 최대 범위 내에서, Shivio는 앱 사용으로 인한 간접적·부수적·결과적 손해에 대해 책임을 지지 않습니다.</p>
      <h2>10. 약관 변경</h2>
      <p>당사는 언제든지 약관을 수정할 권리를 보유합니다. 변경 후 계속 이용 시 동의한 것으로 간주됩니다.</p>
      <h2>11. 문의</h2>
      <p>약관 관련 문의: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `
  },

  zh: {
    privacyTitle: "隐私政策",
    privacyBody: `
      <p><em>最后更新：2026年1月</em></p>
      <h2>1. 简介</h2>
      <p>由 Shivio 运营的 STEPIA（以下简称"我们"）尊重您的隐私。本政策说明我们在您使用 STEPIA 移动应用时如何收集、使用和保护您的信息。</p>
      <h2>2. 我们收集的信息</h2>
      <ul>
        <li><strong>健康与健身数据：</strong>在您明确授权下，从 Apple HealthKit（iOS）或 Google Health Connect（Android）获取的步数、行走距离和消耗的卡路里。</li>
        <li><strong>账户信息：</strong>注册时的电子邮件地址、用户名和头像表情符号。</li>
        <li><strong>个人资料数据：</strong>性别、年龄组、每日步数目标、联赛等级和连续记录。</li>
        <li><strong>使用数据：</strong>用于改进服务的应用交互数据。</li>
      </ul>
      <h2>3. 信息使用目的</h2>
      <ul>
        <li>计算并显示您的每周联赛排名。</li>
        <li>追踪虚拟旅程功能中的累计进度。</li>
        <li>发送联赛结果和日常提醒推送通知（经您许可）。</li>
        <li>通过 RevenueCat 管理您的订阅。</li>
        <li>改善应用性能和用户体验。</li>
      </ul>
      <h2>4. 第三方服务</h2>
      <ul>
        <li><strong>Firebase（Google）：</strong>身份验证和云数据存储。</li>
        <li><strong>RevenueCat：</strong>应用内购买和订阅管理。</li>
        <li><strong>Apple HealthKit / Google Health Connect：</strong>健康数据在设备本地读取，仅同步汇总步数。</li>
      </ul>
      <h2>5. 数据共享</h2>
      <p>我们不会将您的个人或健康数据出售给第三方。步数在排行榜上匿名共享。您的详细健康记录仅您本人可访问。</p>
      <h2>6. 数据保留</h2>
      <p>只要您的账户处于活跃状态，数据就会被保留。您可随时在个人资料页面删除账户，所有相关数据将从我们的服务器中永久删除。</p>
      <h2>7. 您的权利</h2>
      <p>您有权请求访问、更正或删除您的数据。请联系 <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a>。</p>
      <h2>8. 儿童隐私</h2>
      <p>STEPIA 不面向13岁以下用户。我们不会故意收集13岁以下儿童的数据。</p>
      <h2>9. 政策变更</h2>
      <p>我们可能会定期更新本政策。变更后继续使用应用即表示接受修订后的政策。</p>
      <h2>10. 联系我们</h2>
      <p>隐私相关问题：<a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `,
    termsTitle: "服务条款",
    termsBody: `
      <p><em>最后更新：2026年1月</em></p>
      <h2>1. 接受条款</h2>
      <p>下载或使用 STEPIA，即表示您同意本服务条款。如不同意，请勿使用本应用。</p>
      <h2>2. 使用资格</h2>
      <p>您必须年满13周岁方可使用 STEPIA。</p>
      <h2>3. 用户账户</h2>
      <p>您有责任维护账户凭证的机密性，并同意提供准确信息，发现未经授权的使用时及时通知我们。</p>
      <h2>4. 健康数据与权限</h2>
      <p>STEPIA 仅为联赛排名目的请求访问您的健康数据。您可随时在设备设置中撤销此权限。</p>
      <h2>5. 订阅与付款</h2>
      <ul>
        <li>Pro 和 Premium 方案按月或按年计费。</li>
        <li>除非在续订日期前24小时通过 App Store 或 Google Play 取消，否则订阅将自动续订。</li>
        <li>免费试用期结束前未取消将自动转为付费订阅。</li>
        <li>退款按照 Apple App Store 或 Google Play 的退款政策处理。</li>
      </ul>
      <h2>6. 公平竞技政策</h2>
      <p>禁止使用任何外部工具或方法人为增加步数。违规者可能被立即永久封禁。</p>
      <h2>7. 知识产权</h2>
      <p>STEPIA 内的所有内容、设计和商标均归 Shivio 所有。未经书面许可，不得复制、分发或创作衍生作品。</p>
      <h2>8. 免责声明</h2>
      <p>STEPIA 按"现状"提供，不对服务连续性、步数准确性或健身效果作任何保证。</p>
      <h2>9. 责任限制</h2>
      <p>在法律允许的最大范围内，Shivio 不对因使用应用而产生的间接、附带或后果性损害承担责任。</p>
      <h2>10. 条款变更</h2>
      <p>我们保留随时修改条款的权利。变更后继续使用即表示接受。</p>
      <h2>11. 联系我们</h2>
      <p>条款相关问题：<a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `
  },

  es: {
    privacyTitle: "Política de Privacidad",
    privacyBody: `
      <p><em>Última actualización: enero de 2026</em></p>
      <h2>1. Introducción</h2>
      <p>STEPIA, operada por Shivio, respeta tu privacidad. Esta política explica cómo recopilamos, usamos y protegemos tu información al usar la aplicación móvil STEPIA.</p>
      <h2>2. Información que recopilamos</h2>
      <ul>
        <li><strong>Datos de salud y actividad:</strong> Pasos, distancia recorrida y calorías quemadas, obtenidos de Apple HealthKit (iOS) o Google Health Connect (Android) con tu permiso.</li>
        <li><strong>Información de cuenta:</strong> Correo electrónico, nombre de usuario y emoji de avatar.</li>
        <li><strong>Datos de perfil:</strong> Género, grupo de edad, objetivo diario de pasos, nivel de liga y racha.</li>
        <li><strong>Datos de uso:</strong> Interacciones con la app para mejorar el servicio.</li>
      </ul>
      <h2>3. Uso de la información</h2>
      <ul>
        <li>Calcular y mostrar tu clasificación semanal en la liga.</li>
        <li>Registrar tu progreso en el recorrido virtual.</li>
        <li>Enviar notificaciones push sobre resultados y recordatorios diarios.</li>
        <li>Gestionar tu suscripción a través de RevenueCat.</li>
      </ul>
      <h2>4. Servicios de terceros</h2>
      <ul>
        <li><strong>Firebase (Google):</strong> Autenticación y almacenamiento de datos.</li>
        <li><strong>RevenueCat:</strong> Gestión de compras y suscripciones.</li>
        <li><strong>Apple HealthKit / Google Health Connect:</strong> Los datos de salud se leen localmente y solo se sincronizan los pasos totales.</li>
      </ul>
      <h2>5. Compartir datos</h2>
      <p>No vendemos tus datos personales ni de salud a terceros. Los pasos se comparten de forma anónima en la clasificación.</p>
      <h2>6. Retención de datos</h2>
      <p>Los datos se conservan mientras tu cuenta esté activa. Puedes eliminar tu cuenta en cualquier momento desde la pantalla de perfil.</p>
      <h2>7. Tus derechos</h2>
      <p>Tienes derecho a acceder, corregir o eliminar tus datos. Contáctanos en <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a>.</p>
      <h2>8. Privacidad de menores</h2>
      <p>STEPIA no está destinada a menores de 13 años.</p>
      <h2>9. Cambios en esta política</h2>
      <p>Podemos actualizar esta política periódicamente. El uso continuado implica la aceptación de los cambios.</p>
      <h2>10. Contacto</h2>
      <p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `,
    termsTitle: "Términos de Servicio",
    termsBody: `
      <p><em>Última actualización: enero de 2026</em></p>
      <h2>1. Aceptación de los términos</h2>
      <p>Al descargar o usar STEPIA, aceptas estos términos. Si no estás de acuerdo, no uses la aplicación.</p>
      <h2>2. Elegibilidad</h2>
      <p>Debes tener al menos 13 años para usar STEPIA.</p>
      <h2>3. Cuentas de usuario</h2>
      <p>Eres responsable de mantener la confidencialidad de tus credenciales y de proporcionar información precisa.</p>
      <h2>4. Datos de salud y permisos</h2>
      <p>STEPIA solicita acceso a tus datos de salud únicamente para el seguimiento de pasos en la liga. Puedes revocar este permiso en cualquier momento.</p>
      <h2>5. Suscripciones y pagos</h2>
      <ul>
        <li>Los planes Pro y Premium se facturan mensual o anualmente.</li>
        <li>Las suscripciones se renuevan automáticamente a menos que se cancelen 24 horas antes de la fecha de renovación.</li>
        <li>Los reembolsos se gestionan según las políticas de App Store o Google Play.</li>
      </ul>
      <h2>6. Política de juego limpio</h2>
      <p>No se permite el uso de herramientas externas para inflar artificialmente el conteo de pasos. Las infracciones pueden resultar en suspensión permanente.</p>
      <h2>7. Propiedad intelectual</h2>
      <p>Todo el contenido de STEPIA es propiedad de Shivio.</p>
      <h2>8. Exención de garantías</h2>
      <p>STEPIA se proporciona "tal cual", sin garantías de ningún tipo.</p>
      <h2>9. Limitación de responsabilidad</h2>
      <p>Shivio no será responsable de daños indirectos o consecuentes derivados del uso de la aplicación.</p>
      <h2>10. Cambios en los términos</h2>
      <p>Nos reservamos el derecho de modificar estos términos en cualquier momento.</p>
      <h2>11. Contacto</h2>
      <p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `
  },

  fr: {
    privacyTitle: "Politique de Confidentialité",
    privacyBody: `
      <p><em>Dernière mise à jour : janvier 2026</em></p>
      <h2>1. Introduction</h2>
      <p>STEPIA, exploitée par Shivio, respecte votre vie privée. Cette politique explique comment nous collectons, utilisons et protégeons vos informations lors de l'utilisation de l'application mobile STEPIA.</p>
      <h2>2. Informations collectées</h2>
      <ul>
        <li><strong>Données de santé et d'activité :</strong> Nombre de pas, distance parcourue et calories brûlées, via Apple HealthKit (iOS) ou Google Health Connect (Android) avec votre permission.</li>
        <li><strong>Informations de compte :</strong> Adresse e-mail, nom d'utilisateur et emoji d'avatar.</li>
        <li><strong>Données de profil :</strong> Genre, tranche d'âge, objectif quotidien de pas, niveau de ligue et série.</li>
        <li><strong>Données d'utilisation :</strong> Interactions avec l'application pour améliorer le service.</li>
      </ul>
      <h2>3. Utilisation des informations</h2>
      <ul>
        <li>Calculer et afficher votre classement hebdomadaire dans la ligue.</li>
        <li>Suivre votre progression dans le parcours virtuel.</li>
        <li>Envoyer des notifications push sur les résultats et rappels quotidiens.</li>
        <li>Gérer votre abonnement via RevenueCat.</li>
      </ul>
      <h2>4. Services tiers</h2>
      <ul>
        <li><strong>Firebase (Google) :</strong> Authentification et stockage de données.</li>
        <li><strong>RevenueCat :</strong> Gestion des achats et abonnements.</li>
        <li><strong>Apple HealthKit / Google Health Connect :</strong> Les données de santé sont lues localement et seul le total des pas est synchronisé.</li>
      </ul>
      <h2>5. Partage des données</h2>
      <p>Nous ne vendons pas vos données personnelles ou de santé à des tiers. Les pas sont partagés anonymement sur le classement.</p>
      <h2>6. Conservation des données</h2>
      <p>Les données sont conservées tant que votre compte est actif. Vous pouvez supprimer votre compte à tout moment depuis l'écran de profil.</p>
      <h2>7. Vos droits</h2>
      <p>Conformément au RGPD, vous avez le droit d'accéder, de corriger ou de supprimer vos données. Contactez-nous à <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a>.</p>
      <h2>8. Confidentialité des enfants</h2>
      <p>STEPIA n'est pas destinée aux moins de 13 ans.</p>
      <h2>9. Modifications de cette politique</h2>
      <p>Nous pouvons mettre à jour cette politique périodiquement. L'utilisation continue implique l'acceptation des modifications.</p>
      <h2>10. Contact</h2>
      <p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `,
    termsTitle: "Conditions d'Utilisation",
    termsBody: `
      <p><em>Dernière mise à jour : janvier 2026</em></p>
      <h2>1. Acceptation des conditions</h2>
      <p>En téléchargeant ou en utilisant STEPIA, vous acceptez ces conditions. Si vous n'êtes pas d'accord, veuillez ne pas utiliser l'application.</p>
      <h2>2. Éligibilité</h2>
      <p>Vous devez avoir au moins 13 ans pour utiliser STEPIA.</p>
      <h2>3. Comptes utilisateurs</h2>
      <p>Vous êtes responsable de la confidentialité de vos identifiants et de la fourniture d'informations exactes.</p>
      <h2>4. Données de santé et autorisations</h2>
      <p>STEPIA demande l'accès à vos données de santé uniquement pour le suivi des pas dans la ligue. Vous pouvez révoquer cette autorisation à tout moment.</p>
      <h2>5. Abonnements et paiements</h2>
      <ul>
        <li>Les plans Pro et Premium sont facturés mensuellement ou annuellement.</li>
        <li>Les abonnements se renouvellent automatiquement sauf annulation 24 heures avant la date de renouvellement.</li>
        <li>Les remboursements sont gérés selon les politiques d'App Store ou Google Play.</li>
      </ul>
      <h2>6. Politique de fair-play</h2>
      <p>L'utilisation d'outils externes pour gonfler artificiellement le nombre de pas est interdite. Les infractions peuvent entraîner une suspension permanente.</p>
      <h2>7. Propriété intellectuelle</h2>
      <p>Tout le contenu de STEPIA appartient à Shivio.</p>
      <h2>8. Exclusion de garanties</h2>
      <p>STEPIA est fournie "telle quelle", sans garantie d'aucune sorte.</p>
      <h2>9. Limitation de responsabilité</h2>
      <p>Shivio ne sera pas responsable des dommages indirects ou consécutifs résultant de l'utilisation de l'application.</p>
      <h2>10. Modifications des conditions</h2>
      <p>Nous nous réservons le droit de modifier ces conditions à tout moment.</p>
      <h2>11. Contact</h2>
      <p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `
  },

  de: {
    privacyTitle: "Datenschutzerklärung",
    privacyBody: `
      <p><em>Zuletzt aktualisiert: Januar 2026</em></p>
      <h2>1. Einleitung</h2>
      <p>STEPIA, betrieben von Shivio, respektiert Ihre Privatsphäre. Diese Richtlinie erläutert, wie wir Ihre Informationen bei der Nutzung der STEPIA-App erheben, verwenden und schützen.</p>
      <h2>2. Erhobene Informationen</h2>
      <ul>
        <li><strong>Gesundheits- und Fitnessdaten:</strong> Schritte, zurückgelegte Entfernung und verbrannte Kalorien über Apple HealthKit (iOS) oder Google Health Connect (Android) mit Ihrer ausdrücklichen Genehmigung.</li>
        <li><strong>Kontoinformationen:</strong> E-Mail-Adresse, Benutzername und Avatar-Emoji.</li>
        <li><strong>Profildaten:</strong> Geschlecht, Altersgruppe, tägliches Schrittziel, Liga-Level und Streaks.</li>
        <li><strong>Nutzungsdaten:</strong> App-Interaktionen zur Verbesserung des Dienstes.</li>
      </ul>
      <h2>3. Verwendung der Informationen</h2>
      <ul>
        <li>Berechnung und Anzeige Ihres wöchentlichen Liga-Rankings.</li>
        <li>Verfolgung Ihres Fortschritts auf der virtuellen Reise.</li>
        <li>Versenden von Push-Benachrichtigungen über Liga-Ergebnisse.</li>
        <li>Verwaltung Ihres Abonnements über RevenueCat.</li>
      </ul>
      <h2>4. Drittanbieterdienste</h2>
      <ul>
        <li><strong>Firebase (Google):</strong> Authentifizierung und Cloud-Datenspeicherung.</li>
        <li><strong>RevenueCat:</strong> Verwaltung von In-App-Käufen und Abonnements.</li>
        <li><strong>Apple HealthKit / Google Health Connect:</strong> Gesundheitsdaten werden lokal gelesen; nur aggregierte Schrittzahlen werden synchronisiert.</li>
      </ul>
      <h2>5. Datenweitergabe</h2>
      <p>Wir verkaufen Ihre persönlichen Daten oder Gesundheitsdaten nicht an Dritte. Schritte werden anonym in der Rangliste geteilt.</p>
      <h2>6. Datenspeicherung</h2>
      <p>Daten werden gespeichert, solange Ihr Konto aktiv ist. Sie können Ihr Konto jederzeit im Profil löschen.</p>
      <h2>7. Ihre Rechte (DSGVO)</h2>
      <p>Sie haben das Recht auf Auskunft, Berichtigung und Löschung Ihrer Daten. Kontaktieren Sie uns unter <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a>.</p>
      <h2>8. Datenschutz für Kinder</h2>
      <p>STEPIA richtet sich nicht an Kinder unter 13 Jahren.</p>
      <h2>9. Änderungen dieser Richtlinie</h2>
      <p>Wir können diese Richtlinie regelmäßig aktualisieren. Die fortgesetzte Nutzung gilt als Zustimmung.</p>
      <h2>10. Kontakt</h2>
      <p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `,
    termsTitle: "Nutzungsbedingungen",
    termsBody: `
      <p><em>Zuletzt aktualisiert: Januar 2026</em></p>
      <h2>1. Annahme der Bedingungen</h2>
      <p>Durch das Herunterladen oder Verwenden von STEPIA stimmen Sie diesen Nutzungsbedingungen zu.</p>
      <h2>2. Berechtigung</h2>
      <p>Sie müssen mindestens 13 Jahre alt sein, um STEPIA zu nutzen.</p>
      <h2>3. Benutzerkonten</h2>
      <p>Sie sind für die Vertraulichkeit Ihrer Anmeldedaten verantwortlich und verpflichten sich zur Bereitstellung korrekter Informationen.</p>
      <h2>4. Gesundheitsdaten und Berechtigungen</h2>
      <p>STEPIA fordert Zugriff auf Gesundheitsdaten ausschließlich zur Schrittverfolgung im Liga-Ranking. Sie können diese Berechtigung jederzeit in den Geräteeinstellungen widerrufen.</p>
      <h2>5. Abonnements und Zahlungen</h2>
      <ul>
        <li>Pro- und Premium-Pläne werden monatlich oder jährlich abgerechnet.</li>
        <li>Abonnements verlängern sich automatisch, sofern sie nicht 24 Stunden vor dem Verlängerungsdatum gekündigt werden.</li>
        <li>Rückerstattungen richten sich nach den Richtlinien des App Store oder Google Play.</li>
      </ul>
      <h2>6. Fair-Play-Richtlinie</h2>
      <p>Die Verwendung externer Tools zur künstlichen Erhöhung der Schrittzahl ist verboten. Verstöße können zur dauerhaften Sperrung führen.</p>
      <h2>7. Geistiges Eigentum</h2>
      <p>Alle Inhalte von STEPIA sind Eigentum von Shivio.</p>
      <h2>8. Haftungsausschluss</h2>
      <p>STEPIA wird "wie besehen" bereitgestellt, ohne Gewährleistungen jeglicher Art.</p>
      <h2>9. Haftungsbeschränkung</h2>
      <p>Shivio haftet nicht für indirekte oder Folgeschäden aus der Nutzung der App.</p>
      <h2>10. Änderungen der Bedingungen</h2>
      <p>Wir behalten uns das Recht vor, diese Bedingungen jederzeit zu ändern.</p>
      <h2>11. Kontakt</h2>
      <p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>
    `
  },

  pt: { privacyTitle: "Política de Privacidade", privacyBody: `<p><em>Última atualização: janeiro de 2026</em></p><h2>1. Introdução</h2><p>A STEPIA, operada pela Shivio, respeita a sua privacidade. Esta política explica como coletamos, usamos e protegemos suas informações ao usar o aplicativo STEPIA.</p><h2>2. Informações coletadas</h2><ul><li><strong>Dados de saúde e atividade:</strong> Passos, distância percorrida e calorias queimadas via Apple HealthKit (iOS) ou Google Health Connect (Android) com sua permissão.</li><li><strong>Informações da conta:</strong> E-mail, nome de usuário e emoji de avatar.</li><li><strong>Dados do perfil:</strong> Gênero, faixa etária, meta diária de passos, nível de liga e sequência.</li></ul><h2>3. Uso das informações</h2><ul><li>Calcular e exibir sua classificação semanal na liga.</li><li>Acompanhar seu progresso na jornada virtual.</li><li>Enviar notificações push sobre resultados e lembretes diários.</li></ul><h2>4. Serviços de terceiros</h2><ul><li><strong>Firebase (Google):</strong> Autenticação e armazenamento de dados.</li><li><strong>RevenueCat:</strong> Gerenciamento de compras e assinaturas.</li></ul><h2>5. Compartilhamento de dados</h2><p>Não vendemos seus dados pessoais ou de saúde a terceiros.</p><h2>6. Seus direitos</h2><p>Você tem o direito de acessar, corrigir ou excluir seus dados. Entre em contato: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p><h2>7. Privacidade de menores</h2><p>A STEPIA não é destinada a menores de 13 anos.</p><h2>8. Contato</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>`, termsTitle: "Termos de Serviço", termsBody: `<p><em>Última atualização: janeiro de 2026</em></p><h2>1. Aceitação dos termos</h2><p>Ao baixar ou usar a STEPIA, você concorda com estes termos.</p><h2>2. Elegibilidade</h2><p>Você deve ter pelo menos 13 anos para usar a STEPIA.</p><h2>3. Assinaturas e pagamentos</h2><ul><li>Os planos Pro e Premium são cobrados mensalmente ou anualmente.</li><li>As assinaturas são renovadas automaticamente, salvo cancelamento 24 horas antes da renovação.</li><li>Os reembolsos são tratados de acordo com as políticas da App Store ou Google Play.</li></ul><h2>4. Política de fair play</h2><p>O uso de ferramentas externas para inflar artificialmente a contagem de passos é proibido. Violações podem resultar em suspensão permanente.</p><h2>5. Limitação de responsabilidade</h2><p>A Shivio não será responsável por danos indiretos resultantes do uso do aplicativo.</p><h2>6. Contato</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  it: { privacyTitle: "Informativa sulla Privacy", privacyBody: `<p><em>Ultimo aggiornamento: gennaio 2026</em></p><h2>1. Introduzione</h2><p>STEPIA, gestita da Shivio, rispetta la tua privacy. Questa informativa spiega come raccogliamo, usiamo e proteggiamo le tue informazioni.</p><h2>2. Informazioni raccolte</h2><ul><li><strong>Dati sanitari e di fitness:</strong> Passi, distanza percorsa e calorie bruciate tramite Apple HealthKit (iOS) o Google Health Connect (Android) con il tuo consenso.</li><li><strong>Informazioni account:</strong> E-mail, nome utente e avatar emoji.</li><li><strong>Dati del profilo:</strong> Genere, fascia d'età, obiettivo passi, livello lega e serie.</li></ul><h2>3. Uso delle informazioni</h2><p>Per calcolare le classifiche, tracciare i progressi, inviare notifiche e gestire gli abbonamenti tramite RevenueCat.</p><h2>4. Servizi di terze parti</h2><ul><li><strong>Firebase (Google):</strong> Autenticazione e archiviazione dati.</li><li><strong>RevenueCat:</strong> Gestione abbonamenti.</li></ul><h2>5. Condivisione dati</h2><p>Non vendiamo i tuoi dati personali o sanitari a terzi.</p><h2>6. I tuoi diritti</h2><p>Hai il diritto di accedere, correggere o eliminare i tuoi dati. Contattaci: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p><h2>7. Privacy dei minori</h2><p>STEPIA non è destinata a utenti di età inferiore ai 13 anni.</p>`, termsTitle: "Termini di Servizio", termsBody: `<p><em>Ultimo aggiornamento: gennaio 2026</em></p><h2>1. Accettazione dei termini</h2><p>Scaricando o utilizzando STEPIA, accetti questi termini.</p><h2>2. Idoneità</h2><p>Devi avere almeno 13 anni per utilizzare STEPIA.</p><h2>3. Abbonamenti e pagamenti</h2><ul><li>I piani Pro e Premium sono fatturati mensilmente o annualmente.</li><li>Gli abbonamenti si rinnovano automaticamente salvo cancellazione 24 ore prima del rinnovo.</li><li>I rimborsi sono gestiti secondo le politiche di App Store o Google Play.</li></ul><h2>4. Politica di fair play</h2><p>È vietato l'uso di strumenti esterni per gonfiare artificialmente il conteggio dei passi.</p><h2>5. Limitazione di responsabilità</h2><p>Shivio non sarà responsabile per danni indiretti derivanti dall'uso dell'app.</p><h2>6. Contatto</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  ar: { privacyTitle: "سياسة الخصوصية", privacyBody: `<p><em>آخر تحديث: يناير 2026</em></p><h2>1. المقدمة</h2><p>تحترم STEPIA التي تديرها Shivio خصوصيتك. توضح هذه السياسة كيفية جمع معلوماتك واستخدامها وحمايتها.</p><h2>2. المعلومات التي نجمعها</h2><ul><li><strong>بيانات الصحة واللياقة البدنية:</strong> عدد الخطوات والمسافة والسعرات الحرارية من Apple HealthKit أو Google Health Connect بإذنك الصريح.</li><li><strong>معلومات الحساب:</strong> البريد الإلكتروني واسم المستخدم ورمز الصورة الرمزية.</li><li><strong>بيانات الملف الشخصي:</strong> الجنس والفئة العمرية وهدف الخطوات اليومي ومستوى الدوري.</li></ul><h2>3. استخدام المعلومات</h2><p>لحساب تصنيفات الدوري وتتبع التقدم وإرسال الإشعارات وإدارة الاشتراكات.</p><h2>4. الخدمات الخارجية</h2><ul><li><strong>Firebase (Google):</strong> المصادقة وتخزين البيانات.</li><li><strong>RevenueCat:</strong> إدارة الاشتراكات.</li></ul><h2>5. مشاركة البيانات</h2><p>لا نبيع بياناتك الشخصية أو الصحية لأطراف ثالثة.</p><h2>6. حقوقك</h2><p>يحق لك الوصول إلى بياناتك أو تصحيحها أو حذفها. تواصل معنا: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p><h2>7. خصوصية الأطفال</h2><p>STEPIA غير مخصصة للأطفال دون سن 13 عامًا.</p>`, termsTitle: "شروط الخدمة", termsBody: `<p><em>آخر تحديث: يناير 2026</em></p><h2>1. قبول الشروط</h2><p>باستخدام STEPIA، فإنك توافق على هذه الشروط.</p><h2>2. الأهلية</h2><p>يجب أن يكون عمرك 13 عامًا على الأقل لاستخدام STEPIA.</p><h2>3. الاشتراكات والمدفوعات</h2><ul><li>تُفوتر خطط Pro وPremium شهريًا أو سنويًا.</li><li>تتجدد الاشتراكات تلقائيًا ما لم يتم الإلغاء قبل 24 ساعة من تاريخ التجديد.</li><li>تتم معالجة المبالغ المستردة وفق سياسات App Store أو Google Play.</li></ul><h2>4. سياسة اللعب النظيف</h2><p>يُحظر استخدام أدوات خارجية لزيادة عدد الخطوات بشكل مصطنع.</p><h2>5. تحديد المسؤولية</h2><p>لن تكون Shivio مسؤولة عن أي أضرار غير مباشرة ناتجة عن استخدام التطبيق.</p><h2>6. التواصل</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  ru: { privacyTitle: "Политика конфиденциальности", privacyBody: `<p><em>Последнее обновление: январь 2026 г.</em></p><h2>1. Введение</h2><p>STEPIA, управляемая Shivio, уважает вашу конфиденциальность. Данная политика объясняет, как мы собираем, используем и защищаем вашу информацию.</p><h2>2. Собираемая информация</h2><ul><li><strong>Данные о здоровье:</strong> Шаги, дистанция и калории из Apple HealthKit (iOS) или Google Health Connect (Android) с вашего явного разрешения.</li><li><strong>Данные аккаунта:</strong> Email, имя пользователя и эмодзи аватара.</li><li><strong>Данные профиля:</strong> Пол, возрастная группа, цель шагов, уровень лиги и серия.</li></ul><h2>3. Использование информации</h2><p>Для расчёта рейтингов лиги, отслеживания прогресса, отправки уведомлений и управления подписками через RevenueCat.</p><h2>4. Сторонние сервисы</h2><ul><li><strong>Firebase (Google):</strong> Аутентификация и хранение данных.</li><li><strong>RevenueCat:</strong> Управление подписками.</li></ul><h2>5. Передача данных</h2><p>Мы не продаём ваши личные данные третьим лицам.</p><h2>6. Ваши права</h2><p>Вы вправе запросить доступ, исправление или удаление данных. Свяжитесь с нами: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p><h2>7. Конфиденциальность детей</h2><p>STEPIA не предназначена для лиц младше 13 лет.</p>`, termsTitle: "Условия использования", termsBody: `<p><em>Последнее обновление: январь 2026 г.</em></p><h2>1. Принятие условий</h2><p>Используя STEPIA, вы соглашаетесь с настоящими Условиями.</p><h2>2. Возрастное ограничение</h2><p>Вам должно быть не менее 13 лет для использования STEPIA.</p><h2>3. Подписки и оплата</h2><ul><li>Тарифы Pro и Premium оплачиваются ежемесячно или ежегодно.</li><li>Подписки автоматически продлеваются, если не отменены за 24 часа до даты продления.</li><li>Возвраты обрабатываются согласно политике App Store или Google Play.</li></ul><h2>4. Политика честной игры</h2><p>Запрещено использовать внешние инструменты для искусственного увеличения количества шагов.</p><h2>5. Ограничение ответственности</h2><p>Shivio не несёт ответственности за косвенный ущерб от использования приложения.</p><h2>6. Контакты</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  hi: { privacyTitle: "गोपनीयता नीति", privacyBody: `<p><em>अंतिम अपडेट: जनवरी 2026</em></p><h2>1. परिचय</h2><p>Shivio द्वारा संचालित STEPIA आपकी गोपनीयता का सम्मान करता है। यह नीति बताती है कि हम STEPIA ऐप का उपयोग करते समय आपकी जानकारी कैसे एकत्र, उपयोग और सुरक्षित करते हैं।</p><h2>2. एकत्र की गई जानकारी</h2><ul><li><strong>स्वास्थ्य डेटा:</strong> आपकी स्पष्ट अनुमति से Apple HealthKit (iOS) या Google Health Connect (Android) से कदम, दूरी और कैलोरी।</li><li><strong>खाता जानकारी:</strong> ईमेल, उपयोगकर्ता नाम और अवतार इमोजी।</li></ul><h2>3. जानकारी का उपयोग</h2><p>लीग रैंकिंग, प्रगति ट्रैकिंग, सूचनाएं और RevenueCat के माध्यम से सदस्यता प्रबंधन के लिए।</p><h2>4. डेटा साझाकरण</h2><p>हम आपका व्यक्तिगत या स्वास्थ्य डेटा तीसरे पक्ष को नहीं बेचते।</p><h2>5. आपके अधिकार</h2><p>आप अपना डेटा एक्सेस, सुधार या हटाने का अनुरोध कर सकते हैं। संपर्क: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p><h2>6. बच्चों की गोपनीयता</h2><p>STEPIA 13 वर्ष से कम आयु के उपयोगकर्ताओं के लिए नहीं है।</p>`, termsTitle: "सेवा की शर्तें", termsBody: `<p><em>अंतिम अपडेट: जनवरी 2026</em></p><h2>1. शर्तों की स्वीकृति</h2><p>STEPIA का उपयोग करके, आप इन शर्तों से सहमत होते हैं।</p><h2>2. पात्रता</h2><p>STEPIA का उपयोग करने के लिए आपकी आयु कम से कम 13 वर्ष होनी चाहिए।</p><h2>3. सदस्यता और भुगतान</h2><ul><li>Pro और Premium प्लान मासिक या वार्षिक रूप से बिल किए जाते हैं।</li><li>नवीनीकरण से 24 घंटे पहले रद्द नहीं करने पर सदस्यता स्वचालित रूप से नवीनीकृत होती है।</li></ul><h2>4. फेयर प्ले नीति</h2><p>कदमों को कृत्रिम रूप से बढ़ाने के लिए बाहरी टूल का उपयोग प्रतिबंधित है।</p><h2>5. संपर्क</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  th: { privacyTitle: "นโยบายความเป็นส่วนตัว", privacyBody: `<p><em>อัปเดตล่าสุด: มกราคม 2026</em></p><h2>1. บทนำ</h2><p>STEPIA ดำเนินการโดย Shivio เคารพความเป็นส่วนตัวของคุณ นโยบายนี้อธิบายวิธีที่เราเก็บรวบรวม ใช้ และปกป้องข้อมูลของคุณ</p><h2>2. ข้อมูลที่เราเก็บรวบรวม</h2><ul><li><strong>ข้อมูลสุขภาพ:</strong> จำนวนก้าว ระยะทาง และแคลอรี่จาก Apple HealthKit หรือ Google Health Connect ด้วยความยินยอมของคุณ</li><li><strong>ข้อมูลบัญชี:</strong> อีเมล ชื่อผู้ใช้ และอีโมจิอวาตาร์</li></ul><h2>3. การใช้ข้อมูล</h2><p>เพื่อคำนวณอันดับลีก ติดตามความคืบหน้า ส่งการแจ้งเตือน และจัดการการสมัครสมาชิก</p><h2>4. การแบ่งปันข้อมูล</h2><p>เราไม่ขายข้อมูลส่วนตัวหรือข้อมูลสุขภาพของคุณให้กับบุคคลที่สาม</p><h2>5. สิทธิ์ของคุณ</h2><p>คุณมีสิทธิ์เข้าถึง แก้ไข หรือลบข้อมูลของคุณ ติดต่อ: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>`, termsTitle: "เงื่อนไขการใช้บริการ", termsBody: `<p><em>อัปเดตล่าสุด: มกราคม 2026</em></p><h2>1. การยอมรับเงื่อนไข</h2><p>การใช้ STEPIA ถือว่าคุณยอมรับเงื่อนไขเหล่านี้</p><h2>2. คุณสมบัติ</h2><p>คุณต้องมีอายุอย่างน้อย 13 ปีจึงจะใช้ STEPIA ได้</p><h2>3. การสมัครสมาชิกและการชำระเงิน</h2><ul><li>แผน Pro และ Premium ชำระรายเดือนหรือรายปี</li><li>การสมัครสมาชิกจะต่ออายุโดยอัตโนมัติเว้นแต่ยกเลิกก่อน 24 ชั่วโมงก่อนวันต่ออายุ</li></ul><h2>4. นโยบายการเล่นอย่างยุติธรรม</h2><p>ห้ามใช้เครื่องมือภายนอกเพื่อเพิ่มจำนวนก้าวโดยเทียม</p><h2>5. ติดต่อ</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  vi: { privacyTitle: "Chính Sách Quyền Riêng Tư", privacyBody: `<p><em>Cập nhật lần cuối: Tháng 1 năm 2026</em></p><h2>1. Giới thiệu</h2><p>STEPIA do Shivio vận hành, tôn trọng quyền riêng tư của bạn. Chính sách này giải thích cách chúng tôi thu thập, sử dụng và bảo vệ thông tin của bạn.</p><h2>2. Thông tin thu thập</h2><ul><li><strong>Dữ liệu sức khỏe:</strong> Số bước, quãng đường và calo từ Apple HealthKit hoặc Google Health Connect với sự cho phép của bạn.</li><li><strong>Thông tin tài khoản:</strong> Email, tên người dùng và emoji đại diện.</li></ul><h2>3. Sử dụng thông tin</h2><p>Để tính xếp hạng giải đấu, theo dõi tiến trình, gửi thông báo và quản lý đăng ký.</p><h2>4. Chia sẻ dữ liệu</h2><p>Chúng tôi không bán dữ liệu cá nhân hoặc sức khỏe của bạn cho bên thứ ba.</p><h2>5. Quyền của bạn</h2><p>Bạn có quyền truy cập, chỉnh sửa hoặc xóa dữ liệu. Liên hệ: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>`, termsTitle: "Điều Khoản Dịch Vụ", termsBody: `<p><em>Cập nhật lần cuối: Tháng 1 năm 2026</em></p><h2>1. Chấp nhận điều khoản</h2><p>Khi sử dụng STEPIA, bạn đồng ý với các điều khoản này.</p><h2>2. Điều kiện</h2><p>Bạn phải ít nhất 13 tuổi để sử dụng STEPIA.</p><h2>3. Đăng ký và thanh toán</h2><ul><li>Gói Pro và Premium được tính phí hàng tháng hoặc hàng năm.</li><li>Đăng ký tự động gia hạn trừ khi hủy trước 24 giờ trước ngày gia hạn.</li></ul><h2>4. Chính sách chơi công bằng</h2><p>Nghiêm cấm sử dụng công cụ bên ngoài để tăng số bước giả tạo.</p><h2>5. Liên hệ</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  id: { privacyTitle: "Kebijakan Privasi", privacyBody: `<p><em>Terakhir diperbarui: Januari 2026</em></p><h2>1. Pendahuluan</h2><p>STEPIA yang dioperasikan oleh Shivio menghormati privasi Anda. Kebijakan ini menjelaskan cara kami mengumpulkan, menggunakan, dan melindungi informasi Anda.</p><h2>2. Informasi yang dikumpulkan</h2><ul><li><strong>Data kesehatan:</strong> Langkah, jarak, dan kalori dari Apple HealthKit atau Google Health Connect dengan izin Anda.</li><li><strong>Informasi akun:</strong> Email, nama pengguna, dan emoji avatar.</li></ul><h2>3. Penggunaan informasi</h2><p>Untuk menghitung peringkat liga, melacak kemajuan, mengirim notifikasi, dan mengelola langganan.</p><h2>4. Berbagi data</h2><p>Kami tidak menjual data pribadi atau kesehatan Anda kepada pihak ketiga.</p><h2>5. Hak Anda</h2><p>Anda berhak mengakses, memperbaiki, atau menghapus data Anda. Hubungi: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>`, termsTitle: "Ketentuan Layanan", termsBody: `<p><em>Terakhir diperbarui: Januari 2026</em></p><h2>1. Penerimaan ketentuan</h2><p>Dengan menggunakan STEPIA, Anda menyetujui ketentuan ini.</p><h2>2. Kelayakan</h2><p>Anda harus berusia minimal 13 tahun untuk menggunakan STEPIA.</p><h2>3. Langganan dan pembayaran</h2><ul><li>Paket Pro dan Premium ditagih bulanan atau tahunan.</li><li>Langganan diperpanjang otomatis kecuali dibatalkan 24 jam sebelum tanggal pembaruan.</li></ul><h2>4. Kebijakan fair play</h2><p>Dilarang menggunakan alat eksternal untuk meningkatkan jumlah langkah secara buatan.</p><h2>5. Kontak</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  tr: { privacyTitle: "Gizlilik Politikası", privacyBody: `<p><em>Son güncelleme: Ocak 2026</em></p><h2>1. Giriş</h2><p>Shivio tarafından işletilen STEPIA, gizliliğinize saygı duyar. Bu politika, STEPIA uygulamasını kullanırken bilgilerinizi nasıl topladığımızı, kullandığımızı ve koruduğumuzu açıklar.</p><h2>2. Topladığımız bilgiler</h2><ul><li><strong>Sağlık verileri:</strong> İzninizle Apple HealthKit veya Google Health Connect'ten adım sayısı, mesafe ve kalori.</li><li><strong>Hesap bilgileri:</strong> E-posta, kullanıcı adı ve avatar emojisi.</li></ul><h2>3. Bilgilerin kullanımı</h2><p>Lig sıralaması, ilerleme takibi, bildirimler ve RevenueCat aracılığıyla abonelik yönetimi için.</p><h2>4. Veri paylaşımı</h2><p>Kişisel veya sağlık verilerinizi üçüncü taraflara satmıyoruz.</p><h2>5. Haklarınız</h2><p>Verilerinize erişim, düzeltme veya silme talebinde bulunabilirsiniz. İletişim: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>`, termsTitle: "Hizmet Şartları", termsBody: `<p><em>Son güncelleme: Ocak 2026</em></p><h2>1. Şartların kabulü</h2><p>STEPIA'yı kullanarak bu şartları kabul etmiş olursunuz.</p><h2>2. Uygunluk</h2><p>STEPIA'yı kullanmak için en az 13 yaşında olmalısınız.</p><h2>3. Abonelikler ve ödemeler</h2><ul><li>Pro ve Premium planlar aylık veya yıllık faturalandırılır.</li><li>Yenileme tarihinden 24 saat önce iptal edilmediği sürece abonelikler otomatik olarak yenilenir.</li></ul><h2>4. Adil oyun politikası</h2><p>Adım sayısını yapay olarak artırmak için harici araçların kullanılması yasaktır.</p><h2>5. İletişim</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  nl: { privacyTitle: "Privacybeleid", privacyBody: `<p><em>Laatst bijgewerkt: januari 2026</em></p><h2>1. Inleiding</h2><p>STEPIA, beheerd door Shivio, respecteert uw privacy. Dit beleid legt uit hoe we uw informatie verzamelen, gebruiken en beschermen.</p><h2>2. Verzamelde informatie</h2><ul><li><strong>Gezondheidsdata:</strong> Stappen, afstand en calorieën via Apple HealthKit of Google Health Connect met uw toestemming.</li><li><strong>Accountgegevens:</strong> E-mail, gebruikersnaam en avatar-emoji.</li></ul><h2>3. Gebruik van informatie</h2><p>Voor competitierangschikking, voortgangsregistratie, meldingen en abonnementsbeheer.</p><h2>4. Gegevens delen</h2><p>Wij verkopen uw persoonlijke of gezondheidsgegevens niet aan derden.</p><h2>5. Uw rechten (AVG)</h2><p>U heeft het recht op toegang, correctie of verwijdering van uw gegevens. Contacteer: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>`, termsTitle: "Gebruiksvoorwaarden", termsBody: `<p><em>Laatst bijgewerkt: januari 2026</em></p><h2>1. Acceptatie van voorwaarden</h2><p>Door STEPIA te gebruiken, gaat u akkoord met deze voorwaarden.</p><h2>2. Leeftijdsvereiste</h2><p>U moet minimaal 13 jaar oud zijn om STEPIA te gebruiken.</p><h2>3. Abonnementen en betalingen</h2><ul><li>Pro- en Premium-plannen worden maandelijks of jaarlijks gefactureerd.</li><li>Abonnementen worden automatisch verlengd tenzij 24 uur voor de verlengingsdatum opgezegd.</li></ul><h2>4. Fair play-beleid</h2><p>Het gebruik van externe tools om het aantal stappen kunstmatig te verhogen is verboden.</p><h2>5. Contact</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  pl: { privacyTitle: "Polityka Prywatności", privacyBody: `<p><em>Ostatnia aktualizacja: styczeń 2026</em></p><h2>1. Wstęp</h2><p>STEPIA zarządzana przez Shivio szanuje Twoją prywatność. Niniejsza polityka wyjaśnia, jak zbieramy, używamy i chronimy Twoje informacje.</p><h2>2. Zbierane informacje</h2><ul><li><strong>Dane zdrowotne:</strong> Kroki, dystans i kalorie z Apple HealthKit lub Google Health Connect za Twoją zgodą.</li><li><strong>Dane konta:</strong> E-mail, nazwa użytkownika i emoji awatara.</li></ul><h2>3. Wykorzystanie informacji</h2><p>Do obliczania rankingów ligowych, śledzenia postępów, powiadomień i zarządzania subskrypcjami.</p><h2>4. Udostępnianie danych</h2><p>Nie sprzedajemy Twoich danych osobowych ani zdrowotnych podmiotom trzecim.</p><h2>5. Twoje prawa (RODO)</h2><p>Masz prawo dostępu, poprawy lub usunięcia swoich danych. Kontakt: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>`, termsTitle: "Warunki Usługi", termsBody: `<p><em>Ostatnia aktualizacja: styczeń 2026</em></p><h2>1. Akceptacja warunków</h2><p>Korzystając z STEPIA, akceptujesz niniejsze warunki.</p><h2>2. Wymagania wiekowe</h2><p>Musisz mieć co najmniej 13 lat, aby korzystać z STEPIA.</p><h2>3. Subskrypcje i płatności</h2><ul><li>Plany Pro i Premium są rozliczane miesięcznie lub rocznie.</li><li>Subskrypcje odnawiane są automatycznie, chyba że anulowane 24 godziny przed datą odnowienia.</li></ul><h2>4. Polityka fair play</h2><p>Zabrania się używania zewnętrznych narzędzi do sztucznego zwiększania liczby kroków.</p><h2>5. Kontakt</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  sv: { privacyTitle: "Integritetspolicy", privacyBody: `<p><em>Senast uppdaterad: januari 2026</em></p><h2>1. Inledning</h2><p>STEPIA, som drivs av Shivio, respekterar din integritet. Denna policy förklarar hur vi samlar in, använder och skyddar din information.</p><h2>2. Insamlad information</h2><ul><li><strong>Hälsodata:</strong> Steg, avstånd och kalorier från Apple HealthKit eller Google Health Connect med ditt tillstånd.</li><li><strong>Kontoinformation:</strong> E-post, användarnamn och avataremoji.</li></ul><h2>3. Användning av information</h2><p>För ligaklassificering, framstegsuppföljning, aviseringar och prenumerationshantering.</p><h2>4. Datadelning</h2><p>Vi säljer inte dina personliga uppgifter eller hälsodata till tredje part.</p><h2>5. Dina rättigheter</h2><p>Du har rätt att få tillgång till, korrigera eller radera dina uppgifter. Kontakt: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>`, termsTitle: "Användarvillkor", termsBody: `<p><em>Senast uppdaterad: januari 2026</em></p><h2>1. Godkännande av villkor</h2><p>Genom att använda STEPIA godkänner du dessa villkor.</p><h2>2. Ålderskrav</h2><p>Du måste vara minst 13 år för att använda STEPIA.</p><h2>3. Prenumerationer och betalningar</h2><ul><li>Pro och Premium-planer faktureras månadsvis eller årsvis.</li><li>Prenumerationer förnyas automatiskt om de inte avbryts 24 timmar före förnyelsedatumet.</li></ul><h2>4. Fair play-policy</h2><p>Det är förbjudet att använda externa verktyg för att artificiellt öka antalet steg.</p><h2>5. Kontakt</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  ms: { privacyTitle: "Dasar Privasi", privacyBody: `<p><em>Dikemaskini pada: Januari 2026</em></p><h2>1. Pengenalan</h2><p>STEPIA yang dikendalikan oleh Shivio menghormati privasi anda. Dasar ini menerangkan cara kami mengumpul, menggunakan dan melindungi maklumat anda.</p><h2>2. Maklumat yang dikumpul</h2><ul><li><strong>Data kesihatan:</strong> Langkah, jarak dan kalori dari Apple HealthKit atau Google Health Connect dengan kebenaran anda.</li><li><strong>Maklumat akaun:</strong> E-mel, nama pengguna dan emoji avatar.</li></ul><h2>3. Penggunaan maklumat</h2><p>Untuk pengiraan kedudukan liga, penjejakan kemajuan, pemberitahuan dan pengurusan langganan.</p><h2>4. Perkongsian data</h2><p>Kami tidak menjual data peribadi atau kesihatan anda kepada pihak ketiga.</p><h2>5. Hak anda</h2><p>Anda berhak mengakses, membetulkan atau memadam data anda. Hubungi: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>`, termsTitle: "Terma Perkhidmatan", termsBody: `<p><em>Dikemaskini pada: Januari 2026</em></p><h2>1. Penerimaan terma</h2><p>Dengan menggunakan STEPIA, anda bersetuju dengan terma ini.</p><h2>2. Kelayakan</h2><p>Anda mesti berumur sekurang-kurangnya 13 tahun untuk menggunakan STEPIA.</p><h2>3. Langganan dan pembayaran</h2><ul><li>Pelan Pro dan Premium dibilkan setiap bulan atau tahunan.</li><li>Langganan diperbaharui secara automatik melainkan dibatalkan 24 jam sebelum tarikh pembaharuan.</li></ul><h2>4. Dasar main adil</h2><p>Dilarang menggunakan alat luaran untuk meningkatkan kiraan langkah secara buatan.</p><h2>5. Hubungi</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  fil: { privacyTitle: "Patakaran sa Privacy", privacyBody: `<p><em>Huling na-update: Enero 2026</em></p><h2>1. Panimula</h2><p>Ang STEPIA na pinapatakbo ng Shivio ay gumagalang sa iyong privacy. Ipinaliliwanag ng patakarang ito kung paano namin kinokolekta, ginagamit, at pinoprotektahan ang iyong impormasyon.</p><h2>2. Impormasyong kinokolekta</h2><ul><li><strong>Data ng kalusugan:</strong> Mga hakbang, distansya at calories mula sa Apple HealthKit o Google Health Connect na may iyong pahintulot.</li><li><strong>Impormasyon ng account:</strong> Email, username at avatar emoji.</li></ul><h2>3. Paggamit ng impormasyon</h2><p>Para sa pagkalkula ng liga ranking, pagsubaybay ng progreso, mga notification at pamamahala ng subscription.</p><h2>4. Pagbabahagi ng data</h2><p>Hindi namin ibinebenta ang iyong personal o data ng kalusugan sa mga third party.</p><h2>5. Iyong mga karapatan</h2><p>May karapatan kang ma-access, itama, o burahin ang iyong data. Makipag-ugnayan: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>`, termsTitle: "Mga Tuntunin ng Serbisyo", termsBody: `<p><em>Huling na-update: Enero 2026</em></p><h2>1. Pagtanggap ng mga tuntunin</h2><p>Sa paggamit ng STEPIA, sumasang-ayon ka sa mga tuntuning ito.</p><h2>2. Pagiging karapat-dapat</h2><p>Kailangan mong hindi bababa sa 13 taong gulang para gamitin ang STEPIA.</p><h2>3. Mga subscription at pagbabayad</h2><ul><li>Ang mga plano ng Pro at Premium ay sinisingil bawat buwan o taon.</li><li>Awtomatikong nire-renew ang mga subscription maliban kung nakansela 24 na oras bago ang petsa ng pag-renew.</li></ul><h2>4. Patakaran sa fair play</h2><p>Ipinagbabawal ang paggamit ng mga external na tool para artificially na dagdagan ang bilang ng hakbang.</p><h2>5. Makipag-ugnayan</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  uk: { privacyTitle: "Політика конфіденційності", privacyBody: `<p><em>Остання дата оновлення: січень 2026 р.</em></p><h2>1. Вступ</h2><p>STEPIA, якою керує Shivio, поважає вашу конфіденційність. Ця політика пояснює, як ми збираємо, використовуємо та захищаємо вашу інформацію.</p><h2>2. Зібрана інформація</h2><ul><li><strong>Дані про здоров'я:</strong> Кроки, відстань і калорії з Apple HealthKit або Google Health Connect з вашого явного дозволу.</li><li><strong>Дані облікового запису:</strong> Email, ім'я користувача та емодзі аватара.</li></ul><h2>3. Використання інформації</h2><p>Для розрахунку рейтингів ліги, відстеження прогресу, сповіщень та управління підписками.</p><h2>4. Передача даних</h2><p>Ми не продаємо ваші особисті чи медичні дані третім особам.</p><h2>5. Ваші права (GDPR)</h2><p>Ви маєте право на доступ, виправлення або видалення своїх даних. Зв'яжіться: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>`, termsTitle: "Умови використання", termsBody: `<p><em>Остання дата оновлення: січень 2026 р.</em></p><h2>1. Прийняття умов</h2><p>Використовуючи STEPIA, ви погоджуєтесь з цими Умовами.</p><h2>2. Вікові вимоги</h2><p>Вам має бути не менше 13 років для використання STEPIA.</p><h2>3. Підписки та оплата</h2><ul><li>Тарифи Pro та Premium оплачуються щомісяця або щороку.</li><li>Підписки автоматично поновлюються, якщо не скасовані за 24 години до дати поновлення.</li></ul><h2>4. Правила чесної гри</h2><p>Забороняється використовувати зовнішні інструменти для штучного збільшення кількості кроків.</p><h2>5. Контакти</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` },

  bn: { privacyTitle: "গোপনীয়তা নীতি", privacyBody: `<p><em>সর্বশেষ আপডেট: জানুয়ারি ২০২৬</em></p><h2>১. ভূমিকা</h2><p>Shivio পরিচালিত STEPIA আপনার গোপনীয়তাকে সম্মান করে। এই নীতি ব্যাখ্যা করে যে আমরা কীভাবে আপনার তথ্য সংগ্রহ, ব্যবহার এবং সুরক্ষা করি।</p><h2>২. সংগৃহীত তথ্য</h2><ul><li><strong>স্বাস্থ্য তথ্য:</strong> আপনার অনুমতিতে Apple HealthKit বা Google Health Connect থেকে পদক্ষেপ, দূরত্ব এবং ক্যালোরি।</li><li><strong>অ্যাকাউন্ট তথ্য:</strong> ইমেইল, ব্যবহারকারীর নাম এবং অবতার ইমোজি।</li></ul><h2>৩. তথ্যের ব্যবহার</h2><p>লিগ র‍্যাংকিং গণনা, অগ্রগতি ট্র্যাকিং, বিজ্ঞপ্তি এবং সাবস্ক্রিপশন ব্যবস্থাপনার জন্য।</p><h2>৪. ডেটা শেয়ারিং</h2><p>আমরা আপনার ব্যক্তিগত বা স্বাস্থ্য ডেটা তৃতীয় পক্ষের কাছে বিক্রি করি না।</p><h2>৫. আপনার অধিকার</h2><p>আপনার ডেটা অ্যাক্সেস, সংশোধন বা মুছে ফেলার অনুরোধ করতে পারেন। যোগাযোগ: <a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>`, termsTitle: "সেবার শর্তাবলী", termsBody: `<p><em>সর্বশেষ আপডেট: জানুয়ারি ২০২৬</em></p><h2>১. শর্তের স্বীকৃতি</h2><p>STEPIA ব্যবহার করে, আপনি এই শর্তগুলিতে সম্মত হন।</p><h2>২. যোগ্যতা</h2><p>STEPIA ব্যবহার করতে আপনার বয়স কমপক্ষে ১৩ বছর হতে হবে।</p><h2>৩. সাবস্ক্রিপশন ও পেমেন্ট</h2><ul><li>Pro এবং Premium প্ল্যান মাসিক বা বার্ষিক বিল করা হয়।</li><li>নবায়নের তারিখের ২৪ ঘন্টা আগে বাতিল না করলে সাবস্ক্রিপশন স্বয়ংক্রিয়ভাবে নবায়ন হয়।</li></ul><h2>৪. ফেয়ার প্লে নীতি</h2><p>পদক্ষেপ কৃত্রিমভাবে বাড়াতে বাহ্যিক সরঞ্জাম ব্যবহার নিষিদ্ধ।</p><h2>৫. যোগাযোগ</h2><p><a href="mailto:devbyryosuke2025@gmail.com">devbyryosuke2025@gmail.com</a></p>` }
};

// ─── Homepage translations (en/ja/ko existing, others fall back to en) ─────────

const homepageContent = {
  en: {
    heroTitle: "Walk to Win.<br>Step into the Utopia.",
    heroDesc: "Turn your daily steps into a competitive game. Join the league, track your progress, and level up your life.",
    feature1Title: "Weekly Leagues", feature1Desc: "Compete with 30 players worldwide. Finish in the top 7 to promote to the next tier.",
    feature2Title: "Tokaido Journey", feature2Desc: "Track your lifetime steps along the historic route from Nihonbashi to Kyoto.",
    feature3Title: "Privacy First", feature3Desc: "Your health data stays secure. We only sync what's needed for the leaderboard.",
    galleryTitle: "Experience STEPIA", screen1Name: "Home", screen2Name: "League", screen3Name: "Analytics", screen4Name: "Profile",
    faqTitle: "Frequently Asked Questions",
    faq1Q: "How do I join a league?", faq1A: "Just walk! Once you have basic activity and sign in, you'll be automatically matched into a room with 29 others of similar skill level.",
    faq2Q: "Is the step count real-time?", faq2A: "Yes, the app syncs with Apple Health or Google Health Connect every few seconds while open.",
    faq3Q: "Can I use it for free?", faq3A: "Absolutely. The core league and journey features are free. Pro and Premium plans offer extra motivation and ad-free experience.",
    premiumTitle: "Unlock STEPIA Pro", premiumDesc: "Get 1.2x EXP boost, exclusive badges, and an ad-free experience.", premiumBtn: "Start 7 Days Free Trial",
    linkPrivacy: "Privacy Policy", linkTerms: "Terms of Service", linkContact: "Contact Us"
  },
  ja: {
    heroTitle: "歩いて勝つ。<br>ユートピアへの一歩。",
    heroDesc: "毎日の歩数を対戦ゲームに変えましょう。リーグに参加し、進捗を記録し、生活をレベルアップさせましょう。",
    feature1Title: "週間リーグ戦", feature1Desc: "世界中の30人と競い合います。上位7位に入って次のティアへ昇格しましょう。",
    feature2Title: "東海道の旅", feature2Desc: "日本橋から京都までの歴史的なルートに沿って歩数を記録します。",
    feature3Title: "プライバシー第一", feature3Desc: "あなたの健康データは安全に保たれます。",
    galleryTitle: "アプリを体験する", screen1Name: "ホーム", screen2Name: "リーグ", screen3Name: "分析", screen4Name: "プロフィール",
    faqTitle: "よくある質問",
    faq1Q: "リーグにはどうやって参加しますか？", faq1A: "歩くだけです！ログインして活動が検知されると、自動的にマッチングされます。",
    faq2Q: "歩数はリアルタイムですか？", faq2A: "はい、Apple HealthやGoogle Health Connectと数秒おきに同期します。",
    faq3Q: "無料で使えますか？", faq3A: "もちろんです。主要なリーグ機能は無料で利用できます。",
    premiumTitle: "STEPIA Pro を解放", premiumDesc: "経験値1.2倍ブースト、限定バッジ、広告なし体験。", premiumBtn: "7日間の無料体験を始める",
    linkPrivacy: "プライバシーポリシー", linkTerms: "利用規約", linkContact: "お問い合わせ"
  },
  ko: {
    heroTitle: "걸어서 승리하세요.<br>유토피아로 향하는 발걸음.",
    heroDesc: "매일의 걸음 수를 경쟁 게임으로 바꾸세요.",
    feature1Title: "주간 리그", feature1Desc: "전 세계 30명과 경쟁하세요.",
    feature2Title: "도카이도 여정", feature2Desc: "역사적인 경로를 따라 걸음 수를 추적하세요.",
    feature3Title: "개인정보 최우선", feature3Desc: "건강 데이터는 안전하게 유지됩니다.",
    galleryTitle: "STEPIA 경험하기", screen1Name: "홈", screen2Name: "리그", screen3Name: "분석", screen4Name: "프로필",
    faqTitle: "자주 묻는 질문",
    faq1Q: "리그에 어떻게 참여하나요?", faq1A: "그냥 걸으세요! 자동으로 매칭됩니다.",
    faq2Q: "걸음 수는 실시간인가요?", faq2A: "네, 몇 초마다 동기화됩니다.",
    faq3Q: "무료로 사용할 수 있나요?", faq3A: "핵심 기능은 무료입니다.",
    premiumTitle: "STEPIA Pro 잠금 해제", premiumDesc: "1.2배 경험치 부스트, 독점 배지, 광고 없는 환경.", premiumBtn: "7일 무료 평가판 시작",
    linkPrivacy: "개인정보 처리방침", linkTerms: "이용 약관", linkContact: "문의하기"
  }
};

// ─── Core logic ───────────────────────────────────────────────────────────────

function getLangFromUrl() {
  return new URLSearchParams(window.location.search).get('lang');
}

function changeLanguage(lang) {
  const legal = legalContent[lang] || legalContent['en'];
  const home  = homepageContent[lang] || homepageContent['en'];

  // RTL support
  const isRtl = (lang === 'ar');
  document.documentElement.lang = lang;
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

  // Legal pages
  const privT = document.getElementById('privacyTitle');
  if (privT) privT.textContent = legal.privacyTitle;
  const privB = document.getElementById('privacyBody');
  if (privB) privB.innerHTML = legal.privacyBody;

  const termT = document.getElementById('termsTitle');
  if (termT) termT.textContent = legal.termsTitle;
  const termB = document.getElementById('termsBody');
  if (termB) termB.innerHTML = legal.termsBody;

  // Homepage
  const set = (id, val, html = false) => {
    const el = document.getElementById(id);
    if (!el || val === undefined) return;
    html ? (el.innerHTML = val) : (el.textContent = val);
  };
  set('heroTitle', home.heroTitle, true);
  set('heroDesc', home.heroDesc);
  set('feature1Title', home.feature1Title); set('feature1Desc', home.feature1Desc);
  set('feature2Title', home.feature2Title); set('feature2Desc', home.feature2Desc);
  set('feature3Title', home.feature3Title); set('feature3Desc', home.feature3Desc);
  set('galleryTitle', home.galleryTitle);
  set('screen1Name', home.screen1Name); set('screen2Name', home.screen2Name);
  set('screen3Name', home.screen3Name); set('screen4Name', home.screen4Name);
  set('faqTitle', home.faqTitle);
  set('faq1Q', home.faq1Q); set('faq1A', home.faq1A);
  set('faq2Q', home.faq2Q); set('faq2A', home.faq2A);
  set('faq3Q', home.faq3Q); set('faq3A', home.faq3A);
  set('premiumTitle', home.premiumTitle);
  set('premiumDesc', home.premiumDesc);
  set('premiumBtn', home.premiumBtn);
  set('linkPrivacy', home.linkPrivacy);
  set('linkTerms', home.linkTerms);
  set('linkContact', home.linkContact);

  // Update footer links with lang param
  document.querySelectorAll('a[href="privacy.html"]').forEach(a => {
    a.href = `privacy.html?lang=${lang}`;
  });
  document.querySelectorAll('a[href="terms.html"]').forEach(a => {
    a.href = `terms.html?lang=${lang}`;
  });

  // Persist preference & update URL (no page reload)
  localStorage.setItem('stepia_lang', lang);
  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  history.replaceState({}, '', url);
}

document.addEventListener('DOMContentLoaded', () => {
  const supported = Object.keys(legalContent);
  const urlLang = getLangFromUrl();
  const savedLang = localStorage.getItem('stepia_lang');
  const browserLang = navigator.language.split('-')[0];
  const lang = (supported.includes(urlLang) ? urlLang : null)
            || (supported.includes(savedLang) ? savedLang : null)
            || (supported.includes(browserLang) ? browserLang : 'en');

  const sel = document.getElementById('languageSelect');
  if (sel) sel.value = lang;
  changeLanguage(lang);
});
