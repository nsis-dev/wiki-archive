# Conda

*Author: Faph*

## What is Conda?

[Conda](http://conda.pydata.org) is a cross-language package and environment manager. It can be used to install NSIS itself and various plugins and header files.

## Why use Conda for building NSIS installers?

Conda is particularly good at managing packages and installing required packages and its dependencies. NSIS plugins and macro header files can be distributed as conda packages. A repository of NSIS conda packages is available at [the anaconda.org NSIS channel](https://anaconda.org/nsis).

Conda typically runs scripts in isolated environments. Configuring continuous integration or build servers is straightforward.

## How to use Conda

There are two possible approaches for building NSIS installers with conda:

1.  Using 'conda execute'
2.  Creating conda environments manually

### Option 1: Using conda execute

Add this to the top of an NSIS source file:

```nsis
# conda execute
# env:
#  - nsis 3.*
#  - plugin1
#  - plugin2
#  - ...
# channels:
#  - nsis
# run_with: makensis

; NSIS source as usual ...
```

Then compile the file like this:

```text
conda execute yourinstaller.nsi
```

This will create a temporary isolated conda environment with NSIS and the listed plugins installed. You don't need to have NSIS installed first! Then it simply runs `makensis` as usual.

Install [miniconda](http://conda.pydata.org/miniconda.html) and [conda execute](https://anaconda.org/conda-forge/conda-execute) first.

### Option 2: Creating conda environments manually

Create a permanent NSIS environment like this:

```text
conda create --name nsisenv --channel nsis  nsis=3.* plugin1 plugin2 ...
```

Then run `makensis` within that environment to compile an NSIS source file.

This only requires [miniconda](http://conda.pydata.org/miniconda.html).

## Creating Conda packages for NSIS plugins

It’s quite simple to create a "conda recipe" to build packages for NSIS plugins or header files. Just have a look at the examples in [this GitHub repo](https://github.com/faph/NSIS-Conda-Recipes) and create a pull request with a new recipe. Once merged into the repo, the recipe will be built and the package published in the [anaconda.org NSIS channel](https://anaconda.org/nsis).

Alternatively, raise a GitHub issue and someone may be willing to create a recipe.

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Conda) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Conda)
