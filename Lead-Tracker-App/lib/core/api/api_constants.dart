
// Core API configuration constants
import 'package:flutter/foundation.dart';

class ApiConstants {
  ApiConstants._();

  /// Default API port for Suniti backend
  static const int defaultPort = 5000;

  /// Local development URLs
  static const String emulatorBaseUrl = 'http://10.0.2.2:5000';
  static const String localHostBaseUrl = 'http://localhost:5000';

  /// API URL supplied through --dart-define.
  static const String _configuredBaseUrl =
      String.fromEnvironment('API_BASE_URL');

  /// Active API base URL.
  /// Uses the configured URL when provided; otherwise uses local development.
  static final String defaultBaseUrl =
      _configuredBaseUrl.isNotEmpty
          ? _configuredBaseUrl
          : (kIsWeb || defaultTargetPlatform == TargetPlatform.windows
              ? localHostBaseUrl
              : emulatorBaseUrl);

  /// Timeouts
  static const Duration connectTimeout = Duration(seconds: 15);
  static const Duration receiveTimeout = Duration(seconds: 15);
  static const Duration sendTimeout = Duration(seconds: 15);

  /// Secure Storage Keys
  static const String tokenStorageKey = 'suniti_jwt_auth_token';
  static const String userStorageKey = 'suniti_current_employee';
}
