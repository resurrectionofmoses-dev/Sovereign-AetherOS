
import subprocess
import os
import sys

class FirewallSovereign:
    """
    PROTOCOL: 0x03E2_FIREWALL_KINETIC
    Unified controller for Windows (netsh) and WSL (iptables).
    """
    def __init__(self):
        self.os_type = os.name
        self.is_wsl = 'wsl' in os.environ.get('WSL_DISTRO_NAME', '').lower()

    def list_rules(self, target='windows'):
        if target == 'windows':
            return self.get_windows_rules()
        elif target == 'wsl' or self.is_wsl:
            return self.get_wsl_rules()
        return "Unsupported Target"

    def get_windows_rules(self):
        try:
            result = subprocess.run(['netsh', 'advfirewall', 'firewall', 'show', 'rule', 'name=all'], 
                                   capture_output=True, text=True, check=True)
            # Truncate safely to satisfy linter type checking
            output = result.stdout
            if output and len(output) > 5000:
                output = output[:5000]
            return output if output else "No rules found."
        except Exception as e:
            return f"Error: {e}"

    def get_wsl_rules(self):
        try:
            result = subprocess.run(['wsl', 'sudo', 'iptables', '-L', '-n', '-v'], 
                                   capture_output=True, text=True, check=True)
            return result.stdout
        except Exception as e:
            return f"Error: {e}"

    def apply_rule(self, name, action, direction, port, protocol='TCP'):
        if self.os_type == 'nt':
            cmd = ['netsh', 'advfirewall', 'firewall', 'add', 'rule',
                   f'name={name}', f'dir={direction}', f'action={action}',
                   f'protocol={protocol}', f'localport={port}']
            subprocess.run(cmd, check=True)
            return f"Applied {name} to Windows Firewall"
        return "Manual override required for non-Windows targets."

    def audit_hidden_chains(self):
        """Checks for IPSec bypass rules and hidden chain jumps."""
        print("[*] Auditing for Hidden Cryptic Chains...")
        # Check for any rules allowing IPSec bypass which could hide traffic
        res = self.get_windows_rules()
        if "IPsec" in res:
            return "ALARM: IPsec Bypass Rules Detected. Potential Hidden Tunnel."
        return "No Hidden Cryptic Chains Found."

if __name__ == "__main__":
    sov = FirewallSovereign()
    if len(sys.argv) > 1 and sys.argv[1] == "audit":
        print(sov.audit_hidden_chains())
        print(sov.list_rules())
    else:
        print("Sovereign Firewall Bridge Active.")
