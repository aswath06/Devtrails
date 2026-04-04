// lib/models/user.dart
class User {
  final int id;
  final String name;
  final String email;
  final String role;
  final String platform;
  final double rating;
  final String zone;

  User({
    required this.id,
    required this.name,
    required this.email,
    required this.role,
    this.platform = 'Other',
    this.rating = 5.0,
    this.zone = 'N/A',
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'] ?? 0,
      name: json['name'] ?? '',
      email: json['email'] ?? '',
      role: json['role'] ?? 'user',
      platform: json['platform'] ?? 'Other',
      rating: (json['rating'] ?? 5.0).toDouble(),
      zone: json['zone'] ?? 'N/A',
    );
  }
}

// lib/models/plan.dart
class InsurancePlan {
  final int id;
  final String name;
  final double price;
  final double coverage;
  final String description;
  final List<String> features;
  final String color;

  InsurancePlan({
    required this.id,
    required this.name,
    required this.price,
    required this.coverage,
    required this.description,
    required this.features,
    this.color = 'blue',
  });

  factory InsurancePlan.fromJson(Map<String, dynamic> json) {
    return InsurancePlan(
      id: json['id'],
      name: json['name'],
      price: (json['price'] ?? 0.0).toDouble(),
      coverage: (json['coverage'] ?? 0.0).toDouble(),
      description: json['description'] ?? '',
      features: List<String>.from(json['features'] ?? []),
      color: json['color'] ?? 'blue',
    );
  }
}
