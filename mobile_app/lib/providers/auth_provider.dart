// lib/providers/auth_provider.dart
import 'package:flutter/material.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import '../services/api_service.dart';
import '../models/models.dart';

class AuthProvider with ChangeNotifier {
  final ApiService _api = ApiService();
  final storage = const FlutterSecureStorage();
  User? _user;
  bool _loading = false;

  User? get user => _user;
  bool get loading => _loading;

  Future<bool> login(String email, String password) async {
    _loading = true;
    notifyListeners();
    try {
      final response = await _api.post('/login', {'email': email, 'password': password});
      await storage.write(key: 'token', value: response['token']);
      _user = User.fromJson(response['user']);
      _loading = false;
      notifyListeners();
      return true;
    } catch (e) {
      _loading = false;
      notifyListeners();
      return false;
    }
  }

  Future<void> logout() async {
    await storage.delete(key: 'token');
    _user = null;
    notifyListeners();
  }

  Future<void> checkStatus() async {
    final token = await storage.read(key: 'token');
    if (token != null) {
      try {
        final response = await _api.get('/user/dashboard');
        _user = User.fromJson(response['user']);
        notifyListeners();
      } catch (e) {
        logout();
      }
    }
  }
}
