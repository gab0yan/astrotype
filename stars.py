import random

def generate_stars(num_stars):
    stars = []
    for _ in range(num_stars):
        x = random.randint(0, 100)
        y = random.randint(0, 100)
        size = random.uniform(0.5, 2.0)
        opacity = random.uniform(0.2, 0.8)
        stars.append(f"{x}vw {y}vh {size}px {size}px rgba(255, 255, 255, {opacity:.2f})")
    return "box-shadow: " + ",\n".join(stars) + ";"

print(generate_stars(500))