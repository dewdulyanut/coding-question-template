from solution import add


def test_public_examples():
    assert add(2, 3) == 5
    assert add(-1, 1) == 0
    print("public tests passed")


if __name__ == "__main__":
    test_public_examples()
