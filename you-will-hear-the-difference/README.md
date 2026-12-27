# You Will Hear the Difference

An interactive listening story. A sign in a shop makes a promise about sound, and the reader tests it with their own ears.

Play it: https://jakub-charkiewicz.github.io/you-will-hear-the-difference/

## How it works

- One HTML file with no libraries, no tracking and no network requests.
- The music is made in the browser with the Web Audio API: plucked strings and a shaker.
- Chapter one plays the same recording twice, about 2 dB apart.
- The blind test has ten ABX rounds. In one version, everything above about 14 kHz is removed with a tenth-order low-pass filter.
- The score is compared with a binomial distribution, so the reader sees what luck would do.

## Sources

- J. Charkiewicz, "Can you hear 'Hi-Res'?", EUalive, 2026
- J. D. Reiss, "A Meta-Analysis of High Resolution Audio Perceptual Evaluation", Journal of the Audio Engineering Society, 2016
- The ABX blind test at https://theaudiostuff.com/tools/abx-test/

## Use of AI

Jakub Charkiewicz wrote the article and built the original blind test. An AI assistant turned them into this story and wrote its text and code.
