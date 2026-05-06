import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'package:copiloto_admin_saas/app.dart';

void main() {
  testWidgets('renders dashboard bootstrap shell', (WidgetTester tester) async {
    await tester.pumpWidget(const ProviderScope(child: CopilotoApp()));
    await tester.pumpAndSettle();

    expect(find.text('Copiloto Administrativo'), findsOneWidget);
    expect(find.text('Base pronta para evoluir auth, tenant, RBAC e dashboard.'), findsOneWidget);
  });
}
