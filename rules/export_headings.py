lines: list[str] = []

with open("commonwealth.md", "r") as file:
    lines = file.readlines()

lines = [line.strip() + "\n" for line in lines if line.strip().startswith("#")]
lines = [line.replace("# ", "* ") for line in lines]
lines = [line.replace("#", "    ") for line in lines]

with open("headings.md", "w") as file:
    file.writelines(lines)
