import 'package:flutter/material.dart';

class DashboardPage extends StatelessWidget {
  const DashboardPage({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final width = MediaQuery.sizeOf(context).width;
    final isCompact = width < 900;

    return Scaffold(
      body: SingleChildScrollView(
        child: Container(
          decoration: const BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [
                Color(0xFFF8F2E8),
                Color(0xFFE7F2EF)
              ]
            )
          ),
          child: SafeArea(
            child: Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 1180),
                child: Padding(
                  padding: const EdgeInsets.all(24),
                  child: Flex(
                    direction: isCompact ? Axis.vertical : Axis.horizontal,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      if (isCompact)
                        _HeroPanel(theme: theme)
                      else
                        Expanded(
                          flex: 5,
                          child: _HeroPanel(theme: theme)
                        ),
                      const SizedBox(width: 24, height: 24),
                      if (isCompact)
                        _StatusPanel(theme: theme)
                      else
                        Expanded(
                          flex: 4,
                          child: _StatusPanel(theme: theme)
                        )
                    ]
                  )
                )
              )
            )
          )
        )
      ),
    );
  }
}

class _HeroPanel extends StatelessWidget {
  const _HeroPanel({required this.theme});

  final ThemeData theme;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(28),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              decoration: BoxDecoration(
                color: theme.colorScheme.primary.withValues(alpha: 0.12),
                borderRadius: BorderRadius.circular(999)
              ),
              child: Text(
                'MVP Foundation',
                style: theme.textTheme.bodyMedium?.copyWith(
                  color: theme.colorScheme.primary,
                  fontWeight: FontWeight.w700
                )
              )
            ),
            const SizedBox(height: 24),
            Text('Copiloto Administrativo', style: theme.textTheme.headlineLarge),
            const SizedBox(height: 16),
            Text(
              'Base pronta para evoluir auth, tenant, RBAC e dashboard.',
              style: theme.textTheme.bodyLarge
            ),
            const SizedBox(height: 24),
            Wrap(
              spacing: 12,
              runSpacing: 12,
              children: const [
                _FeatureChip(label: 'Flutter Web'),
                _FeatureChip(label: 'Riverpod'),
                _FeatureChip(label: 'go_router'),
                _FeatureChip(label: 'Firebase-ready')
              ]
            )
          ]
        )
      )
    );
  }
}

class _StatusPanel extends StatelessWidget {
  const _StatusPanel({required this.theme});

  final ThemeData theme;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        _InfoCard(
          title: 'Sequência recomendada',
          subtitle: 'Fundação, ambientes, autenticação, tenant, RBAC e auditoria.',
          color: const Color(0xFF0F766E)
        ),
        const SizedBox(height: 16),
        _InfoCard(
          title: 'Ambientes',
          subtitle: 'development, staging e production separados desde o bootstrap.',
          color: const Color(0xFFE76F51)
        ),
        const SizedBox(height: 16),
        _InfoCard(
          title: 'Próximo passo',
          subtitle: 'Integrar Firebase Auth e membership por companyId.',
          color: const Color(0xFF8B5CF6)
        )
      ]
    );
  }
}

class _InfoCard extends StatelessWidget {
  const _InfoCard({
    required this.title,
    required this.subtitle,
    required this.color
  });

  final String title;
  final String subtitle;
  final Color color;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: 12,
              height: 12,
              margin: const EdgeInsets.only(top: 6),
              decoration: BoxDecoration(
                color: color,
                borderRadius: BorderRadius.circular(999)
              )
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    title,
                    style: theme.textTheme.headlineSmall?.copyWith(fontSize: 18)
                  ),
                  const SizedBox(height: 8),
                  Text(subtitle, style: theme.textTheme.bodyMedium)
                ]
              )
            )
          ]
        )
      )
    );
  }
}

class _FeatureChip extends StatelessWidget {
  const _FeatureChip({required this.label});

  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: const Color(0xFFE5E7EB))
      ),
      child: Text(
        label,
        style: Theme.of(context).textTheme.bodyMedium?.copyWith(
          fontWeight: FontWeight.w600
        )
      )
    );
  }
}
