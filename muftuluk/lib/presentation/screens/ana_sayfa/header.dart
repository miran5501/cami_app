import 'package:flutter/material.dart';
import 'package:muftuluk/presentation/screens/ayarlar/ayarlar.dart';
import 'package:muftuluk/presentation/screens/harita/harita.dart'; // ✅ Harita ekranını import et
import 'package:provider/provider.dart';
import 'package:muftuluk/core/providers/language_provider.dart';

class AnaSayfaHeader extends StatelessWidget {
  const AnaSayfaHeader({super.key});

  @override
  Widget build(BuildContext context) {
    final lang = Provider.of<LanguageProvider>(context).localizations;
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;

    // Tema uyumlu mavi renk
    final accentColor = isDark ? const Color(0xFF4ECDC4) : const Color(0xFF2B8A7E);

    return Container(
      color: isDark ? const Color(0xFF1A1A1A) : const Color(0xFFF5F5F5),
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Üst kısım - Konum ve Ayarlar
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                children: [
                  IconButton(
                    onPressed: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (_) => const SettingsScreen(),
                        ),
                      );
                    },
                    icon: Icon(
                      Icons.settings,
                      color: isDark ? Colors.white70 : Colors.black54,
                      size: 20,
                    ),
                  ),
                  const SizedBox(width: 4),
                  Text(
                    "${lang.translate("location")}: İzmit",
                    style: TextStyle(
                      color: isDark ? Colors.white70 : Colors.black54,
                      fontSize: 14,
                    ),
                  ),
                ],
              ),
              GestureDetector(
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => const HaritaScreen(),
                    ),
                  );
                },
                child: Text(
                  lang.translate("map_view"),
                  style: TextStyle(
                    color: accentColor,
                    fontSize: 14,
                    fontWeight: FontWeight.w500,
                  ),
                ),
              ),
            ],
          ),

          const SizedBox(height: 20),

          // Başlık
          Text(
            lang.translate("nearby_mosques"),
            style: TextStyle(
              color: isDark ? Colors.white : Colors.black,
              fontSize: 28,
              fontWeight: FontWeight.bold,
            ),
          ),

          const SizedBox(height: 20),

          // Filtrele ve Sıralama
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                decoration: BoxDecoration(
                  border: Border.all(color: accentColor),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Row(
                  children: [
                    Icon(
                      Icons.filter_list,
                      color: accentColor,
                      size: 18,
                    ),
                    const SizedBox(width: 8),
                    Text(
                      lang.translate("filter"),
                      style: TextStyle(
                        color: accentColor,
                        fontSize: 14,
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                  ],
                ),
              ),
              Text(
                "${lang.translate("sort")}: ${lang.translate("nearest")}",
                style: TextStyle(
                  color: isDark ? Colors.white70 : Colors.black54,
                  fontSize: 14,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
