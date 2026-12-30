from solution import add


def test_scoring_cases():
    assert add(0, 0) == 0
    assert add(100, 250) == 350
    assert add(-5, -7) == -12
    assert add(123456, 654321) == 777777
    print("scoring tests passed")


if __name__ == "__main__":
    test_scoring_cases()
