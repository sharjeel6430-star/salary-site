"""Draw the three threshold-freeze charts and build the data pack zip from the CSV files.

Run from the repo root: python3 scripts/freeze-charts.py
Writes public/research/data/threshold-freeze-2026/chart1..3 PNGs and freeze_data_pack.zip.
"""

import csv
import zipfile
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import FuncFormatter

DIR = Path("public/research/data/threshold-freeze-2026")
NAVY, RED, GREY = "#012169", "#C8102E", "#6b7280"
SOURCE = "Source: UK Salary Tools analysis of GOV.UK and ONS data · uksalarytools.co.uk"
plt.rcParams.update(
    {
        "font.family": "DejaVu Sans",
        "font.size": 13,
        "axes.spines.top": False,
        "axes.spines.right": False,
    }
)
gbp = FuncFormatter(lambda v, _: f"£{v:,.0f}")


def rows(name):
    with open(DIR / name, newline="") as fh:
        return list(csv.DictReader(fh))


def finish(fig, title, file):
    fig.suptitle(title, x=0.02, ha="left", fontsize=18, fontweight="bold", color=NAVY)
    fig.text(0.02, 0.015, SOURCE, fontsize=10, color=GREY)
    fig.savefig(DIR / file, dpi=100)
    plt.close(fig)


# Chart 1: extra income tax by salary, 2026/27 and 2027/28.
cost = rows("freeze_cost_by_salary.csv")
salaries = [s for s in sorted({int(r["salary"]) for r in cost}) if s >= 20000]
by = {(r["tax_year"], int(r["salary"])): float(r["extra_income_tax"]) for r in cost}
fig, ax = plt.subplots(figsize=(12, 6.75))
fig.subplots_adjust(left=0.08, right=0.98, top=0.86, bottom=0.17)
x = range(len(salaries))
w = 0.4
ax.bar(
    [i - w / 2 for i in x],
    [by[("2026/27", s)] for s in salaries],
    w,
    color=NAVY,
    label="2026/27",
)
ax.bar(
    [i + w / 2 for i in x],
    [by[("2027/28", s)] for s in salaries],
    w,
    color=RED,
    label="2027/28",
)
ax.set_xticks(list(x), [f"£{s // 1000}k" for s in salaries])
ax.yaxis.set_major_formatter(gbp)
ax.set_xlabel("Salary")
ax.set_ylabel("Extra income tax a year")
ax.legend(frameon=False, loc="upper left")
ax.grid(axis="y", alpha=0.3)
finish(
    fig,
    "Extra income tax caused by the threshold freeze, by salary",
    "chart1_extra_tax_by_salary.png",
)

# Chart 2: frozen vs inflation-linked thresholds.
th = rows("thresholds_frozen_vs_indexed.csv")
years = [r["tax_year"] for r in th]
fig, axes = plt.subplots(1, 2, figsize=(12, 6.75))
fig.subplots_adjust(left=0.08, right=0.98, top=0.84, bottom=0.2, wspace=0.28)
for ax, key, name in [
    (axes[0], "personal_allowance", "Personal allowance"),
    (axes[1], "higher_rate_threshold", "40% threshold"),
]:
    ax.plot(
        years,
        [int(r[f"{key}_frozen"]) for r in th],
        color=NAVY,
        lw=3,
        marker="o",
        label="Frozen",
    )
    ax.plot(
        years,
        [int(r[f"{key}_indexed"]) for r in th],
        color=RED,
        lw=3,
        marker="o",
        ls="--",
        label="If uprated with CPI",
    )
    ax.set_title(name, loc="left", fontsize=14, color=NAVY)
    ax.yaxis.set_major_formatter(gbp)
    ax.tick_params(axis="x", rotation=45)
    ax.grid(axis="y", alpha=0.3)
axes[0].legend(frameon=False, loc="upper left")
finish(
    fig,
    "Frozen vs inflation-linked income tax thresholds, 2021/22 to 2027/28",
    "chart2_thresholds.png",
)

# Chart 3: weeks of full-time minimum-wage work covered by the personal allowance.
mw = rows("minimum_wage_and_allowance.csv")
fig, ax = plt.subplots(figsize=(12, 6.75))
fig.subplots_adjust(left=0.08, right=0.98, top=0.86, bottom=0.17)
vals = [float(r["fulltime_weeks_covered"]) for r in mw]
bars = ax.bar(
    [r["tax_year"] for r in mw], vals, color=[NAVY] * (len(vals) - 2) + [RED, RED]
)
for b, v in zip(bars, vals, strict=True):
    ax.text(
        b.get_x() + b.get_width() / 2, v + 0.5, f"{v:.1f}", ha="center", fontsize=12
    )
ax.set_ylabel("Full-time weeks (37.5 hours) tax-free")
ax.set_ylim(0, max(vals) * 1.15)
ax.grid(axis="y", alpha=0.3)
finish(
    fig,
    "Weeks of National Living Wage work covered by the £12,570 allowance",
    "chart3_minimum_wage_weeks.png",
)

# Data pack: four CSV files, three charts and the README.
files = [
    "README.txt",
    *sorted(p.name for p in DIR.glob("*.csv")),
    *sorted(p.name for p in DIR.glob("chart*.png")),
]
with zipfile.ZipFile(DIR / "freeze_data_pack.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for f in files:
        z.write(DIR / f, f"uksalarytools-threshold-freeze-2026/{f}")
print("wrote", len(files), "files into freeze_data_pack.zip")
