# Vim

# Description

[Vim](http://www.vim.org/) is an advanced text editor that seeks to provide the power of the de-facto Unix editor *Vi*, with a more complete feature set. Several syntax files supporting NSIS are available, all of them support NSIS up to version 2.46, the most recently updated one is provided by Chris Morgan.

# Installation

- Place your .vim file in *$VIMRUNTIME\syntax* or in *vimfiles\syntax*
- If you want NSIS script headers to be highlighted as well, add the following to your vimrc:

`augroup filetypedetect `\
`    au BufNewFile,BufRead *.nsh setf nsis `\
`augroup END `

For more detailed instructions, please refer to the individual Github projects!

# Links

**[NSIS-syntax-highlighting](https://github.com/vim-scripts/NSIS-syntax-highlighting)** by Chris Morgan\
[nsis.vim](https://github.com/vim-scripts/nsis.vim) by Wenzhi Liang\
[NSIS-2.0--Syntax](https://github.com/vim-scripts/NSIS-2.0--Syntax) by Scott Barker\
[Nsis-color](https://github.com/vim-scripts/Nsis-color) by Artem Zankovich

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Vim) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Vim)
