import pandas as pd
import matplotlib.pyplot as plt
from dataset_utils import read_fake_and_true

fake, true = read_fake_and_true()

# Class distribution
plt.figure(figsize=(5,4))
plt.bar(["Fake", "Real"], [len(fake), len(true)])
plt.title("Fake vs Real News Distribution")
plt.ylabel("Number of Articles")
plt.show()

# Text length distribution
fake_len = fake["text"].str.len()
true_len = true["text"].str.len()

plt.figure(figsize=(6,4))
plt.hist(fake_len, bins=50, alpha=0.6, label="Fake")
plt.hist(true_len, bins=50, alpha=0.6, label="Real")
plt.legend()
plt.xlabel("Text Length")
plt.ylabel("Frequency")
plt.title("Text Length Distribution")
plt.show()
