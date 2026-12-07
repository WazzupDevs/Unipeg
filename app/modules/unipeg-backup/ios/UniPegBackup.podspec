Pod::Spec.new do |s|
  s.name = 'UniPegBackup'
  s.version = '1.0.0'
  s.summary = 'Local encrypted transfers for UniPeg'
  s.license = 'UNLICENSED'
  s.author = 'UniPeg'
  s.homepage = 'https://github.com/WazzupDevs/Unipeg'
  s.platform = :ios, '16.4'
  s.swift_version = '5.9'
  s.source = { :git => 'https://github.com/WazzupDevs/Unipeg.git' }
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.source_files = '*.swift'
end
