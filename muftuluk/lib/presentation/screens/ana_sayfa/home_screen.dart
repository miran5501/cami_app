import 'package:flutter/material.dart';
import 'package:muftuluk/data/models/ana_sayfa_kartlar_model.dart';
import 'package:muftuluk/data/models/ana_sayfa_kartlar_request_model.dart';
import 'package:muftuluk/data/services/ana_sayfa_kartlar_service.dart';
import 'package:provider/provider.dart';
import './header.dart';
import 'package:muftuluk/core/providers/language_provider.dart';
import 'package:muftuluk/core/localization/app_localizations.dart';
import 'package:muftuluk/presentation/screens/detay/cami_tarihce.dart';

class AnaSayfaScreen extends StatefulWidget {
  const AnaSayfaScreen({super.key});

  @override
  State<AnaSayfaScreen> createState() => _AnaSayfaScreenState();
}

class _AnaSayfaScreenState extends State<AnaSayfaScreen> {
  final AnaSayfaKartlarService _service = AnaSayfaKartlarService();
  late Future<List<AnaSayfaKartModel>> futureKartlar;
  int? selectedIndex;

  @override
  void initState() {
    super.initState();
    selectedIndex = 0; // İlk kart açık olarak başlasın
    futureKartlar = _service.fetchKartlar(
      AnaSayfaKartlarRequest(dilKodu: "tr", enlem: 41.0053, boylam: 28.9768),
    );
  }

  @override
  Widget build(BuildContext context) {
    final lang = Provider.of<LanguageProvider>(context).localizations;
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;

    // Tema uyumlu mavi renk
    final accentColor = isDark ? const Color(0xFF4ECDC4) : const Color(0xFF2B8A7E);

    return Scaffold(
      backgroundColor: isDark ? const Color(0xFF1A1A1A) : const Color(0xFFF5F5F5),
      body: SafeArea(
        child: Column(
          children: [
            const AnaSayfaHeader(),
            Expanded(
              child: FutureBuilder<List<AnaSayfaKartModel>>(
                future: futureKartlar,
                builder: (context, snapshot) {
                  if (snapshot.connectionState == ConnectionState.waiting) {
                    return Center(
                      child: CircularProgressIndicator(
                        color: accentColor,
                      ),
                    );
                  }
                  if (snapshot.hasError) {
                    final errorMsg = snapshot.error.toString().replaceFirst(
                      "Exception: ",
                      "",
                    );
                    return Center(
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          const Icon(Icons.error_outline, color: Colors.red, size: 40),
                          const SizedBox(height: 8),
                          Text(
                            lang.translate("error"),
                            style: const TextStyle(
                              color: Colors.red,
                              fontWeight: FontWeight.bold,
                              fontSize: 16,
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            errorMsg,
                            textAlign: TextAlign.center,
                            style: const TextStyle(color: Colors.white70),
                          ),
                        ],
                      ),
                    );
                  }

                  if (!snapshot.hasData || snapshot.data!.isEmpty) {
                    return Center(
                      child: Text(
                        lang.translate("no_data"),
                        style: const TextStyle(color: Colors.white70),
                      ),
                    );
                  }

                  final kartlar = snapshot.data!;
                  return ListView.builder(
                    padding: const EdgeInsets.all(16),
                    itemCount: kartlar.length,
                    itemBuilder: (context, index) {
                      final kart = kartlar[index];
                      final bool isFirst = index == 0;
                      final bool isExpanded = selectedIndex == index;

                      return Container(
                        margin: const EdgeInsets.only(bottom: 16),
                        child: isFirst
                          ? _buildFeaturedCard(kart, lang, index, isExpanded, isDark, accentColor)
                          : _buildRegularCard(kart, lang, index, isExpanded, isDark, accentColor),
                      );
                    },
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildFeaturedCard(AnaSayfaKartModel kart, AppLocalizations lang, int index, bool isExpanded, bool isDark, Color accentColor) {
    return GestureDetector(
      onTap: () {
        setState(() {
          selectedIndex = selectedIndex == index ? null : index;
        });
      },
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 400),
        curve: Curves.easeOut,
        height: isExpanded ? 300 : 80,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: accentColor.withValues(alpha: 0.3), width: 1),
        ),
        child: ClipRRect(
          borderRadius: BorderRadius.circular(15),
          child: Stack(
            alignment: Alignment.bottomCenter,
            children: [
              if (isExpanded && kart.kapakFotograf != null && kart.kapakFotograf!.isNotEmpty)
                Positioned.fill(
                  child: AnimatedOpacity(
                    duration: const Duration(milliseconds: 400),
                    opacity: isExpanded ? 1.0 : 0.0,
                    child: AnimatedScale(
                      duration: const Duration(milliseconds: 400),
                      scale: isExpanded ? 1.0 : 0.8,
                      alignment: Alignment.bottomCenter,
                      child: Image.network(
                        kart.kapakFotograf!,
                        height: double.infinity,
                        width: double.infinity,
                        fit: BoxFit.cover,
                        alignment: Alignment.center,
                        errorBuilder: (context, error, stackTrace) => Container(
                          color: isDark ? const Color(0xFF2A2A2A) : const Color(0xFFE0E0E0),
                          child: Icon(
                            Icons.mosque,
                            color: accentColor,
                            size: 60,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              if (!isExpanded)
                Container(
                  color: isDark ? const Color(0xFF2A2A2A) : Colors.white,
                  width: double.infinity,
                  height: double.infinity,
                ),
              if (isExpanded)
                Positioned.fill(
                  child: Container(
                    decoration: const BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                        colors: [
                          Colors.transparent,
                          Colors.transparent,
                          Colors.black54,
                          Colors.black87,
                        ],
                        stops: [0.0, 0.5, 0.8, 1.0],
                      ),
                    ),
                  ),
                ),
              Positioned(
                top: 16,
                left: 16,
                right: 56,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      kart.ad ?? lang.translate("unnamed"),
                      style: TextStyle(
                        color: isExpanded ? Colors.white : (isDark ? Colors.white : Colors.black),
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                        shadows: isExpanded ? [
                          const Shadow(
                            color: Colors.black54,
                            offset: Offset(1, 1),
                            blurRadius: 3,
                          ),
                        ] : null,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      "${kart.mesafe.toStringAsFixed(0)} m",
                      style: TextStyle(
                        color: isExpanded
                          ? Colors.white.withValues(alpha: 0.9)
                          : (isDark ? Colors.white70 : Colors.black54),
                        fontSize: 14,
                        shadows: isExpanded ? [
                          const Shadow(
                            color: Colors.black54,
                            offset: Offset(1, 1),
                            blurRadius: 3,
                          ),
                        ] : null,
                      ),
                    ),
                  ],
                ),
              ),
              if (isExpanded && kart.adres != null)
                Positioned(
                  bottom: 16,
                  left: 16,
                  right: 56,
                  child: Text(
                    kart.adres!,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 14,
                      shadows: [
                        Shadow(
                          color: Colors.black54,
                          offset: Offset(1, 1),
                          blurRadius: 3,
                        ),
                      ],
                    ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
              if (!isExpanded && kart.adres != null)
                Positioned(
                  top: 48,
                  left: 16,
                  right: 56,
                  child: Text(
                    kart.adres!,
                    style: TextStyle(
                      color: isDark ? Colors.white60 : Colors.black45,
                      fontSize: 12,
                    ),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
              Positioned(
                top: 16,
                right: 16,
                child: GestureDetector(
                  onTap: () {
                    Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (_) => TarihceScreen(mekanId: kart.id),
                      ),
                    );
                  },
                  child: Container(
                    width: 40,
                    height: 40,
                    decoration: BoxDecoration(
                      color: accentColor,
                      borderRadius: BorderRadius.circular(20),
                      boxShadow: isExpanded ? [
                        BoxShadow(
                          color: Colors.black.withValues(alpha: 0.3),
                          offset: const Offset(0, 2),
                          blurRadius: 6,
                        ),
                      ] : null,
                    ),
                    child: Icon(
                      Icons.arrow_forward,
                      color: Colors.black,
                      size: 20,
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildRegularCard(AnaSayfaKartModel kart, AppLocalizations lang, int index, bool isExpanded, bool isDark, Color accentColor) {
    return GestureDetector(
      onTap: () {
        setState(() {
          selectedIndex = selectedIndex == index ? null : index;
        });
      },
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 400),
        curve: Curves.easeOut,
        height: isExpanded ? 200 : 80,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: accentColor.withValues(alpha: 0.3), width: 1),
        ),
        child: ClipRRect(
          borderRadius: BorderRadius.circular(15),
          child: Stack(
            alignment: Alignment.bottomCenter,
            children: [
              if (isExpanded && kart.kapakFotograf != null && kart.kapakFotograf!.isNotEmpty)
                Positioned.fill(
                  child: AnimatedOpacity(
                    duration: const Duration(milliseconds: 400),
                    opacity: isExpanded ? 1.0 : 0.0,
                    child: AnimatedScale(
                      duration: const Duration(milliseconds: 400),
                      scale: isExpanded ? 1.0 : 0.8,
                      alignment: Alignment.bottomCenter,
                      child: Image.network(
                        kart.kapakFotograf!,
                        height: double.infinity,
                        width: double.infinity,
                        fit: BoxFit.cover,
                        alignment: Alignment.center,
                        errorBuilder: (context, error, stackTrace) => Container(
                          color: isDark ? const Color(0xFF2A2A2A) : const Color(0xFFE0E0E0),
                          child: Icon(
                            Icons.mosque,
                            color: accentColor,
                            size: 50,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              if (!isExpanded)
                Container(
                  color: isDark ? const Color(0xFF2A2A2A) : Colors.white,
                  width: double.infinity,
                  height: double.infinity,
                ),
              if (isExpanded)
                Positioned.fill(
                  child: Container(
                    decoration: const BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                        colors: [
                          Colors.transparent,
                          Colors.transparent,
                          Colors.black54,
                          Colors.black87,
                        ],
                        stops: [0.0, 0.5, 0.8, 1.0],
                      ),
                    ),
                  ),
                ),
              Positioned(
                top: 16,
                left: 16,
                right: 56,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      kart.ad ?? lang.translate("unnamed"),
                      style: TextStyle(
                        color: isDark ? Colors.white : Colors.black,
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                        shadows: isExpanded ? [
                          const Shadow(
                            color: Colors.black54,
                            offset: Offset(1, 1),
                            blurRadius: 3,
                          ),
                        ] : null,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      "${kart.mesafe.toStringAsFixed(0)} m",
                      style: TextStyle(
                        color: isExpanded
                          ? Colors.white.withValues(alpha: 0.9)
                          : (isDark ? Colors.white70 : Colors.black54),
                        fontSize: 14,
                        shadows: isExpanded ? [
                          const Shadow(
                            color: Colors.black54,
                            offset: Offset(1, 1),
                            blurRadius: 3,
                          ),
                        ] : null,
                      ),
                    ),
                  ],
                ),
              ),
              if (isExpanded && kart.adres != null)
                Positioned(
                  bottom: 16,
                  left: 16,
                  right: 56,
                  child: Text(
                    kart.adres!,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 14,
                      shadows: [
                        Shadow(
                          color: Colors.black54,
                          offset: Offset(1, 1),
                          blurRadius: 3,
                        ),
                      ],
                    ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
              if (!isExpanded && kart.adres != null)
                Positioned(
                  top: 48,
                  left: 16,
                  right: 56,
                  child: Text(
                    kart.adres!,
                    style: TextStyle(
                      color: isDark ? Colors.white60 : Colors.black45,
                      fontSize: 12,
                    ),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
              Positioned(
                top: 16,
                right: 16,
                child: GestureDetector(
                  onTap: () {
                    Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (_) => TarihceScreen(mekanId: kart.id),
                      ),
                    );
                  },
                  child: Container(
                    width: 40,
                    height: 40,
                    decoration: BoxDecoration(
                      color: accentColor,
                      borderRadius: BorderRadius.circular(20),
                      boxShadow: isExpanded ? [
                        BoxShadow(
                          color: Colors.black.withValues(alpha: 0.3),
                          offset: const Offset(0, 2),
                          blurRadius: 6,
                        ),
                      ] : null,
                    ),
                    child: Icon(
                      Icons.arrow_forward,
                      color: Colors.black,
                      size: 20,
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
