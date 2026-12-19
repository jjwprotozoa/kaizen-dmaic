"""Describe nested counts from one mature cohort. Reads no files or services."""
import argparse
import json


def funnel(stages):
    counts = {}
    for item in stages:
        name, _, value = item.partition("=")
        name = name.strip()
        if not name or name in counts or not value.isdecimal():
            raise ValueError("Use distinct stage names and nonnegative integer counts")
        counts[name] = int(value)
    items = list(counts.items())
    if len(items) < 2:
        raise ValueError("Supply at least two ordered stages")
    steps = []
    for (start, n), (end, k) in zip(items, items[1:]):
        if k > n:
            raise ValueError("Counts must be nested within one cohort")
        steps.append(dict(start=start, end=end, entered=n, reached=k,
                          drop=n-k, conversion_pct=round(100*k/n, 2) if n else None))
    return dict(steps=steps, overall_pct=round(100*items[-1][1]/items[0][1], 2)
                if items[0][1] else None)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stages", nargs="+", metavar="name=count")
    try:
        print(json.dumps(funnel(parser.parse_args().stages), indent=2))
    except ValueError as exc:
        parser.error(str(exc))
