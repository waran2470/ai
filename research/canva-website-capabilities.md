# CanvaでのWebサイト作成・公開

確認日: 2026-12-01

Canvaはコードを書かずにCanvaエディター上でWebサイトをデザインし、公開・管理できる。公式ヘルプはレスポンシブWebサイト、1ページのランディングページ等、複数ページのサイトも案内している。Canva Free、Pro、Teams、Educationで利用できる。

Canva Freeは無料の`my.canva.site`ドメインで最大5サイトを公開可能。Freeで公開する場合、サイト下部にCanvaのフッターが表示され、最大10セクション/ページの公開制限がある。Canva Pro、Teams、Educationではサイト数やセクション制限が異なる。外部で購入した独自ドメインの接続には、Pro、Teams、BusinessまたはEducationが対象とされ、Educationは教師による公開承認が必要な場合がある。契約条件・組織プランにより画面と権限が異なるので、公開前に利用中のアカウントで確認する。

Canvaで作るサイトは、テンプレートやビジュアル編集と簡便な公開に向く。SparkDeskのような実行環境を含むWebアプリ、サーバーAPI、データベース、認証、外部サービス連携をCanvaのデザインからそのまま置き換えるものではない。既存サイトをCanvaで作り直す場合は、UI/宣伝ページのCanva版として別に作り、機能アプリはManus Webdev側で維持するのが実用的。Canva MCPのCreate Designは編集可能なCanvaデザインを新規作成するが、作成済みのものをMCP経由で直接編集したり、公開まで自動実行する保証はない。デザイン作成と公開は別操作。

Canva MCPの利用ポリシーでは、統合利用時にCanvaへのアクセスであることを明示し、OAuth権限の限定・データフロー表示・認証情報保護を求める。CanvaのBrand Kit情報はCanvaデザイン内だけで使用でき、Canvaテンプレートを解析・分解・再現してCanva外の成果物に流用してはならない。既存デザインやBrand Kitを読み出すときは、ユーザーのその場の明示操作が必要。

## References

[1]: https://www.canva.com/help/canva-websites/ "Canva Websites overview and getting started guide"
[2]: https://www.canva.com/help/publishing-websites-for-free/ "Publish websites to a free domain"
[3]: https://www.canva.com/help/publishing-websites-own-domains/ "Use your own domains to publish websites"
[4]: https://www.canva.dev/docs/mcp/usage-policy/ "Canva MCP Usage Policy"
[5]: https://www.canva.dev/docs/mcp/ "Canva MCP overview"
