'use client'

import { useState } from 'react'
import {
  Zap,
  Network,
  Wifi,
  Settings,
  Monitor,
  Cpu,
  HardDrive,
  Download,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'

interface Tweak {
  id: string
  title: string
  description: string
  commands: string[]
  registryKeys?: string[]
  category: 'fps' | 'network' | 'system'
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'fps' | 'ethernet' | 'wifi' | 'all'>('all')
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set())
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const tweaks: Tweak[] = [
    // FPS TWEAKS
    {
      id: 'gpu-priority',
      title: 'GPU Priority Optimization',
      description: 'Set GPU scheduling to prioritize gaming performance',
      commands: [
        'REG ADD "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v "GPU Priority" /t REG_DWORD /d 8 /f',
        'REG ADD "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v "Priority" /t REG_DWORD /d 6 /f',
        'REG ADD "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v "Scheduling Category" /t REG_SZ /d "High" /f'
      ],
      category: 'fps'
    },
    {
      id: 'disable-fullscreen-opt',
      title: 'Disable Fullscreen Optimizations',
      description: 'Prevents Windows from interfering with game rendering',
      commands: [
        'REG ADD "HKCU\\System\\GameConfigStore" /v "GameDVR_Enabled" /t REG_DWORD /d 0 /f',
        'REG ADD "HKCU\\System\\GameConfigStore" /v "GameDVR_FSEBehaviorMode" /t REG_DWORD /d 2 /f',
        'REG ADD "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\GameDVR" /v "AllowGameDVR" /t REG_DWORD /d 0 /f'
      ],
      category: 'fps'
    },
    {
      id: 'hardware-acceleration',
      title: 'Hardware Accelerated GPU Scheduling',
      description: 'Enable HAGS for better GPU performance (Windows 10/11)',
      commands: [
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers" /v "HwSchMode" /t REG_DWORD /d 2 /f'
      ],
      category: 'fps'
    },
    {
      id: 'visual-effects',
      title: 'Disable Visual Effects',
      description: 'Turn off animations and visual effects for better FPS',
      commands: [
        'REG ADD "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\VisualEffects" /v "VisualFXSetting" /t REG_DWORD /d 2 /f',
        'REG ADD "HKCU\\Control Panel\\Desktop" /v "UserPreferencesMask" /t REG_BINARY /d 9012038010000000 /f',
        'REG ADD "HKCU\\Control Panel\\Desktop\\WindowMetrics" /v "MinAnimate" /t REG_SZ /d 0 /f'
      ],
      category: 'fps'
    },
    {
      id: 'power-plan',
      title: 'Ultimate Performance Power Plan',
      description: 'Maximize CPU performance and disable power throttling',
      commands: [
        'powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61',
        'powercfg /setactive e9a42b02-d5df-448d-aa00-03f14749eb61',
        'powercfg /change monitor-timeout-ac 0',
        'powercfg /change standby-timeout-ac 0'
      ],
      category: 'fps'
    },

    // ETHERNET TWEAKS
    {
      id: 'ethernet-interrupt',
      title: 'Ethernet Interrupt Moderation',
      description: 'Optimize network adapter for lowest latency',
      commands: [
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters\\Interfaces" /v "TcpAckFrequency" /t REG_DWORD /d 1 /f',
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters\\Interfaces" /v "TCPNoDelay" /t REG_DWORD /d 1 /f'
      ],
      category: 'network'
    },
    {
      id: 'tcp-optimizer',
      title: 'TCP/IP Stack Optimization',
      description: 'Fine-tune TCP for gaming (low latency)',
      commands: [
        'netsh int tcp set global autotuninglevel=normal',
        'netsh int tcp set global chimney=enabled',
        'netsh int tcp set global dca=enabled',
        'netsh int tcp set global netdma=enabled',
        'netsh int tcp set global timestamps=disabled',
        'netsh int tcp set global rss=enabled',
        'netsh int tcp set heuristics disabled',
        'netsh interface tcp set global ecncapability=disabled',
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters" /v "DefaultTTL" /t REG_DWORD /d 64 /f',
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters" /v "MaxUserPort" /t REG_DWORD /d 65534 /f',
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters" /v "TcpTimedWaitDelay" /t REG_DWORD /d 30 /f'
      ],
      category: 'network'
    },
    {
      id: 'ethernet-offload',
      title: 'Network Adapter Offloading',
      description: 'Disable offloading for minimum latency (Ethernet)',
      commands: [
        'netsh int tcp set global rsc=disabled',
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Services\\NDIS\\Parameters" /v "MaxNumRssCpus" /t REG_DWORD /d 4 /f'
      ],
      category: 'network'
    },
    {
      id: 'nagle-algorithm',
      title: 'Disable Nagle\'s Algorithm',
      description: 'Reduce packet buffering delay for gaming',
      commands: [
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters" /v "TcpAckFrequency" /t REG_DWORD /d 1 /f',
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters" /v "TCPNoDelay" /t REG_DWORD /d 1 /f',
        'REG ADD "HKLM\\SOFTWARE\\Microsoft\\MSMQ\\Parameters" /v "TCPNoDelay" /t REG_DWORD /d 1 /f'
      ],
      category: 'network'
    },
    {
      id: 'dns-cache',
      title: 'DNS Cache Optimization',
      description: 'Optimize DNS for faster lookups',
      commands: [
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Services\\Dnscache\\Parameters" /v "MaxCacheTtl" /t REG_DWORD /d 86400 /f',
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Services\\Dnscache\\Parameters" /v "MaxNegativeCacheTtl" /t REG_DWORD /d 0 /f',
        'ipconfig /flushdns'
      ],
      category: 'network'
    },
    {
      id: 'qos-ethernet',
      title: 'Disable QoS Packet Scheduler',
      description: 'Remove bandwidth reservation for ethernet',
      commands: [
        'REG ADD "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Psched" /v "NonBestEffortLimit" /t REG_DWORD /d 0 /f'
      ],
      category: 'network'
    },

    // WIFI TWEAKS
    {
      id: 'wifi-power',
      title: 'WiFi Power Management',
      description: 'Disable power saving on WiFi adapter',
      commands: [
        'powercfg /setacvalueindex scheme_current sub_none wirelessidle 0',
        'powercfg /setactive scheme_current',
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters" /v "DisableTaskOffload" /t REG_DWORD /d 0 /f'
      ],
      category: 'network'
    },
    {
      id: 'wifi-roaming',
      title: 'WiFi Roaming Aggressiveness',
      description: 'Set WiFi to stay connected to current AP',
      commands: [
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters" /v "EnablePMTUDiscovery" /t REG_DWORD /d 1 /f',
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters" /v "EnablePMTUBHDetect" /t REG_DWORD /d 0 /f'
      ],
      category: 'network'
    },
    {
      id: 'wifi-throughput',
      title: 'WiFi Throughput Optimization',
      description: 'Boost WiFi performance',
      commands: [
        'netsh wlan set autoconfig enabled=no interface="Wi-Fi"',
        'netsh wlan set autoconfig enabled=yes interface="Wi-Fi"',
        'netsh wlan set blockednetworks display=hide'
      ],
      category: 'network'
    },

    // SYSTEM TWEAKS
    {
      id: 'disable-services',
      title: 'Disable Unnecessary Services',
      description: 'Stop background services that consume resources',
      commands: [
        'sc config SysMain start=disabled',
        'sc stop SysMain',
        'sc config DiagTrack start=disabled',
        'sc stop DiagTrack',
        'sc config dmwappushservice start=disabled',
        'sc stop dmwappushservice'
      ],
      category: 'system'
    },
    {
      id: 'timer-resolution',
      title: 'System Timer Resolution',
      description: 'Improve system timer accuracy for better frame pacing',
      commands: [
        'bcdedit /set useplatformclock true',
        'bcdedit /set disabledynamictick yes',
        'bcdedit /set tscsyncpolicy enhanced'
      ],
      category: 'system'
    },
    {
      id: 'game-mode',
      title: 'Windows Game Mode',
      description: 'Enable Game Mode for resource prioritization',
      commands: [
        'REG ADD "HKCU\\Software\\Microsoft\\GameBar" /v "AutoGameModeEnabled" /t REG_DWORD /d 1 /f',
        'REG ADD "HKCU\\Software\\Microsoft\\GameBar" /v "AllowAutoGameMode" /t REG_DWORD /d 1 /f'
      ],
      category: 'system'
    },
    {
      id: 'core-parking',
      title: 'Disable CPU Core Parking',
      description: 'Keep all CPU cores active',
      commands: [
        'REG ADD "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Power\\PowerSettings\\54533251-82be-4824-96c1-47b60b740d00\\0cc5b647-c1df-4637-891a-dec35c318583" /v "ValueMax" /t REG_DWORD /d 0 /f'
      ],
      category: 'system'
    }
  ]

  const toggleCard = (id: string) => {
    setExpandedCards(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const copyCommands = (tweak: Tweak) => {
    const allCommands = tweak.commands.join('\n')
    navigator.clipboard.writeText(allCommands)
    setCopiedId(tweak.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const downloadScript = () => {
    const filteredTweaks = activeTab === 'all'
      ? tweaks
      : tweaks.filter(t =>
          activeTab === 'fps' ? t.category === 'fps' : t.category === 'network'
        )

    let script = `@echo off
:: PC FPS & Network Optimizer Script
:: Run this script as Administrator
:: Generated from PC Optimizer Tool

echo ========================================
echo PC FPS & Network Optimizer
echo ========================================
echo.
echo This will optimize your PC for gaming performance
echo Press Ctrl+C to cancel or any key to continue...
pause > nul
echo.

`
    filteredTweaks.forEach(tweak => {
      script += `echo Applying: ${tweak.title}\n`
      tweak.commands.forEach(cmd => {
        script += `${cmd}\n`
      })
      script += `echo.\n\n`
    })

    script += `echo ========================================
echo Optimization Complete!
echo Please restart your PC for changes to take effect.
echo ========================================
pause
`

    const blob = new Blob([script], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `pc-optimizer-${activeTab}.bat`
    a.click()
    URL.revokeObjectURL(url)
  }

  const filteredTweaks = activeTab === 'all'
    ? tweaks
    : activeTab === 'fps'
      ? tweaks.filter(t => t.category === 'fps')
      : tweaks.filter(t => t.category === 'network')

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Zap className="w-16 h-16 text-indigo-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            PC FPS & Network Optimizer
          </h1>
          <p className="text-gray-400 text-lg">
            Boost FPS, reduce latency, and optimize your network for competitive gaming
          </p>
        </div>

        {/* Warning */}
        <div className="bg-yellow-900/30 border border-yellow-600 rounded-lg p-4 mb-8 flex items-start gap-3">
          <AlertCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-yellow-500 mb-1">Administrator Required</h3>
            <p className="text-sm text-gray-300">
              All tweaks require running Command Prompt or PowerShell as Administrator.
              Create a system restore point before applying changes.
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-3 mb-8">
          <button
            onClick={() => setActiveTab('all')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <Settings className="w-5 h-5" />
            All Tweaks
          </button>
          <button
            onClick={() => setActiveTab('fps')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'fps'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <Monitor className="w-5 h-5" />
            FPS Boost
          </button>
          <button
            onClick={() => setActiveTab('ethernet')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'ethernet'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <Network className="w-5 h-5" />
            Ethernet & WiFi
          </button>
          <button
            onClick={() => setActiveTab('wifi')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'wifi'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <Wifi className="w-5 h-5" />
            Network Only
          </button>
        </div>

        {/* Download All Button */}
        <div className="mb-8">
          <button
            onClick={downloadScript}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold rounded-lg transition-all"
          >
            <Download className="w-5 h-5" />
            Download {activeTab === 'all' ? 'All' : activeTab.toUpperCase()} Tweaks as .BAT Script
          </button>
        </div>

        {/* Tweaks Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredTweaks.map(tweak => (
            <div key={tweak.id} className="tweak-card">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {tweak.category === 'fps' && <Monitor className="w-5 h-5 text-indigo-400" />}
                    {tweak.category === 'network' && <Network className="w-5 h-5 text-green-400" />}
                    {tweak.category === 'system' && <Cpu className="w-5 h-5 text-purple-400" />}
                    <h3 className="font-bold text-lg">{tweak.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm">{tweak.description}</p>
                </div>
                <button
                  onClick={() => toggleCard(tweak.id)}
                  className="ml-4 p-2 hover:bg-gray-700 rounded transition-colors"
                >
                  {expandedCards.has(tweak.id) ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>
              </div>

              {expandedCards.has(tweak.id) && (
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Commands:</h4>
                  <div className="bg-gray-900 rounded p-3 mb-3 max-h-64 overflow-y-auto">
                    <code className="text-xs text-green-400">
                      {tweak.commands.map((cmd, idx) => (
                        <div key={idx} className="mb-2 break-all">
                          {cmd}
                        </div>
                      ))}
                    </code>
                  </div>
                  <button
                    onClick={() => copyCommands(tweak)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded transition-colors"
                  >
                    {copiedId === tweak.id ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        Copy Commands
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p className="mb-2">
            <strong>Note:</strong> Always create a system restore point before making registry changes.
          </p>
          <p>
            For best results, restart your PC after applying tweaks.
            Test your ping and FPS to measure improvements.
          </p>
        </div>
      </div>
    </main>
  )
}
