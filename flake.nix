{
  description = "Tools this project needs: `nix develop -c <tool>`";
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-26.11";
  outputs =
    { nixpkgs, ... }:
    let
      pkgs = nixpkgs.legacyPackages.x86_64-linux;
    in
    {
      devShells.x86_64-linux.default = pkgs.mkShellNoCC {
        packages = with pkgs; [
          prettier
          reuse
          # The tools for each language: gwi/formatters-per-language.md
          nixfmt
          deadnix
          actionlint
          zizmor
          yamllint
          markdownlint-cli2
          lychee
          shellcheck
          shfmt
          hadolint
          # Tools that run code (scripts/isolated.sh)
          bubblewrap
          nodejs_24
        ];
      };
    };
}
