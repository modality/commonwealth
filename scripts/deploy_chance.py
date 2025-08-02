from itertools import combinations

D6 = [1, 2, 3, 4, 5, 6]

REGIMENTS = {
    "Fusil": 9,
    "Jezail": 8,
    "Lance": 8,
    "Contarii": 7,
    "Hastarii": 6,
    "Dimarchi": 6,
}

INDIVIDUAL_OUTCOMES = {
    "Fusil": 0,
    "Jezail": 0,
    "Lance": 0,
    "Contarii": 0,
    "Hastarii": 0,
    "Dimarchi": 0,
}

for i in D6:
    for j in D6:
        for k in REGIMENTS.keys():
            if i+j >= REGIMENTS[k]:
                INDIVIDUAL_OUTCOMES[k] += 1

TOTAL_OUTCOMES = 36 ** 6
COMBOS = [[]]


for r in D6:
    size_r_combos = list(combinations(REGIMENTS.keys(), r))
    # print(size_r_combos)
    COMBOS += size_r_combos

print(f"total outcomes: {TOTAL_OUTCOMES}")
print(f"total combinations: {len(COMBOS)}")


OUTCOME_SIZE = {
    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0
}


for combo in COMBOS:
    size = len(combo)
    mult = 1
    for k in INDIVIDUAL_OUTCOMES.keys():
        if k in combo:
            mult *= INDIVIDUAL_OUTCOMES[k]
        else:
            mult *= 36 - INDIVIDUAL_OUTCOMES[k]
    OUTCOME_SIZE[size] += mult

print("outcome size")
print(OUTCOME_SIZE)

print("as a percentage")
print({k: round((v/TOTAL_OUTCOMES) * 100, 3) for k, v in OUTCOME_SIZE.items()})

print("total counted")
print(sum(v for v in OUTCOME_SIZE.values()))
print(f"total outcomes: {TOTAL_OUTCOMES}")


# 0: 0.79%
# 1: 6.65%
# 2: 21.39%
# 3: 33.27%
# 4: 26.34%
# 5: 10.10%
# 6: 1.47%


# 0-1: 7.44%
# 2-4: 81.0%
# 56: 11.57%
