# Nix

## Nix

**⚠️ This is third-party installation method without official support**

Nix is a cross-platform package manager for Unix-like systems, supporting Linux, macOS and Windows Subsystem for Linux (WSL)

### Usage

Nix configuration

`environment.systemPackages = [ pkgs.nsis ];`

Nix shell

`nix-shell -p nsis`

### Related Links

- [NixOS](https://nixos.org/)
- [NSIS manifest for Nix](https://github.com/NixOS/nixpkgs/blob/master/pkgs/by-name/ns/nsis/package.nix)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Nix) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Nix)
