#include <iostream>
#include <vector>
#include <iomanip>
using namespace std;

struct Meal {
    string name;
    double grams, calories, protein, carb, fat, fiber, sugar, sodium;
};

int main() {
    vector<Meal> meals = {
        {"Chicken breast", 150, 165, 31, 0, 3.6, 0, 0, 74},
        {"Brown rice", 180, 110, 2.5, 23, 0.9, 1.8, 0.2, 5}
    };

    double c = 0, p = 0, cb = 0, f = 0, fi = 0, su = 0, so = 0;

    for (auto &m : meals) {
        c += m.calories * m.grams / 100.0;
        p += m.protein * m.grams / 100.0;
        cb += m.carb * m.grams / 100.0;
        f += m.fat * m.grams / 100.0;
        fi += m.fiber * m.grams / 100.0;
        su += m.sugar * m.grams / 100.0;
        so += m.sodium * m.grams / 100.0;
    }

    cout << fixed << setprecision(1);
    cout << "Calories: " << c << "\n";
    cout << "Protein: " << p << " g\n";
    cout << "Carbs: " << cb << " g\n";
    cout << "Fat: " << f << " g\n";
    cout << "Fiber: " << fi << " g\n";
    cout << "Sugar: " << su << " g\n";
    cout << "Sodium: " << so << " mg\n";
    return 0;
}