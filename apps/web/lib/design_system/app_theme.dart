import 'package:flutter/material.dart';

class AppTheme {
  static ThemeData light() {
    const background = Color(0xFFF5F1E8);
    const surface = Color(0xFFFFFCF6);
    const accent = Color(0xFF0F766E);
    const highlight = Color(0xFFE76F51);
    const ink = Color(0xFF1F2937);

    final colorScheme = ColorScheme.fromSeed(
      seedColor: accent,
      brightness: Brightness.light
    ).copyWith(
      primary: accent,
      secondary: highlight,
      surface: surface,
      onSurface: ink
    );

    return ThemeData(
      useMaterial3: true,
      colorScheme: colorScheme,
      scaffoldBackgroundColor: background,
      textTheme: const TextTheme(
        headlineLarge: TextStyle(
          fontSize: 40,
          fontWeight: FontWeight.w700,
          color: ink
        ),
        headlineSmall: TextStyle(
          fontSize: 24,
          fontWeight: FontWeight.w700,
          color: ink
        ),
        bodyLarge: TextStyle(
          fontSize: 16,
          height: 1.5,
          color: ink
        ),
        bodyMedium: TextStyle(
          fontSize: 14,
          height: 1.5,
          color: ink
        )
      ),
      cardTheme: const CardThemeData(
        color: surface,
        elevation: 0,
        margin: EdgeInsets.zero,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.all(Radius.circular(24))
        )
      )
    );
  }
}
