import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import 'design_system/app_theme.dart';
import 'features/dashboard/dashboard_page.dart';

final _router = GoRouter(
  routes: [
    GoRoute(
      path: '/',
      builder: (context, state) => const DashboardPage()
    )
  ]
);

class CopilotoApp extends StatelessWidget {
  const CopilotoApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'Copiloto Administrativo',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.light(),
      routerConfig: _router
    );
  }
}
