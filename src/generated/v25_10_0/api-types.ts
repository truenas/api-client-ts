/**
 * FROZEN — generated once, then hand-maintained. Do not regenerate.
 *
 * v25.10 is released and its API cannot change, so this directory is a record
 * rather than an output. It also carries two things no dump can reproduce, so
 * regenerating deletes them silently: the `virt.*` namespace, whose models
 * middleware removed from every version directory in b9c330ee94, and
 * `pool.dataset.encryption_algorithm_choices`, removed in 22ce5eac51.
 *
 * And one thing the dump gets wrong: the `pool.dataset.query` event payload.
 * Every slice's events carry the running tree's models rather than that
 * version's, so a dump taken from master describes this one with v26's shape.
 * It is held at the call side's shape here — see `src/generated-hand-maintained.spec.ts`.
 *
 * `yarn generate:api` still generates the whole chain — later versions are
 * deltas against this one — but leaves files carrying this marker untouched.
 */

export const Aclmode = {
  Passthrough: 'PASSTHROUGH',
  Restricted: 'RESTRICTED',
  Discard: 'DISCARD',
  Inherit: 'INHERIT',
} as const;
export type Aclmode = (typeof Aclmode)[keyof typeof Aclmode];

export const ACLTemplateEntryAcltypeInput = {
  Nfs4: 'NFS4',
  Posix1e: 'POSIX1E',
} as const;
export type ACLTemplateEntryAcltypeInput = (typeof ACLTemplateEntryAcltypeInput)[keyof typeof ACLTemplateEntryAcltypeInput];

export const Acltype = {
  Nfs4: 'NFS4',
  Posix1e: 'POSIX1E',
} as const;
export type Acltype = (typeof Acltype)[keyof typeof Acltype];

export const Action = {
  Start: 'START',
  Stop: 'STOP',
  Pause: 'PAUSE',
} as const;
export type Action = (typeof Action)[keyof typeof Action];

export const Advpowermgmt = {
  Disabled: 'DISABLED',
  '1': '1',
  '64': '64',
  '127': '127',
  '128': '128',
  '192': '192',
  '254': '254',
} as const;
export type Advpowermgmt = (typeof Advpowermgmt)[keyof typeof Advpowermgmt];

export const Algorithm = {
  Aes128Ccm: 'AES-128-CCM',
  Aes192Ccm: 'AES-192-CCM',
  Aes256Ccm: 'AES-256-CCM',
  Aes128Gcm: 'AES-128-GCM',
  Aes192Gcm: 'AES-192-GCM',
  Aes256Gcm: 'AES-256-GCM',
} as const;
export type Algorithm = (typeof Algorithm)[keyof typeof Algorithm];

export const AppContainerDetailsStateInput = {
  Crashed: 'crashed',
  Created: 'created',
  Exited: 'exited',
  Running: 'running',
  Starting: 'starting',
} as const;
export type AppContainerDetailsStateInput = (typeof AppContainerDetailsStateInput)[keyof typeof AppContainerDetailsStateInput];

export const Atime = {
  On: 'ON',
  Off: 'OFF',
  Inherit: 'INHERIT',
} as const;
export type Atime = (typeof Atime)[keyof typeof Atime];

export const Authenticator = {
  Level1: 'LEVEL_1',
  Level2: 'LEVEL_2',
} as const;
export type Authenticator = (typeof Authenticator)[keyof typeof Authenticator];

export const AuthMeSource = {
  Local: 'LOCAL',
  Activedirectory: 'ACTIVEDIRECTORY',
  Ldap: 'LDAP',
} as const;
export type AuthMeSource = (typeof AuthMeSource)[keyof typeof AuthMeSource];

export const Authmethod = {
  None: 'NONE',
  Chap: 'CHAP',
  ChapMutual: 'CHAP_MUTUAL',
} as const;
export type Authmethod = (typeof Authmethod)[keyof typeof Authmethod];

export const Autotrim = {
  On: 'ON',
  Off: 'OFF',
} as const;
export type Autotrim = (typeof Autotrim)[keyof typeof Autotrim];

export const Basic = {
  Inherit: 'INHERIT',
  Noinherit: 'NOINHERIT',
} as const;
export type Basic = (typeof Basic)[keyof typeof Basic];

export const Blocksize = {
  '512': 512,
  '1024': 1024,
  '2048': 2048,
  '4096': 4096,
} as const;
export type Blocksize = (typeof Blocksize)[keyof typeof Blocksize];

export const Bootloader = {
  UefiCsm: 'UEFI_CSM',
  Uefi: 'UEFI',
} as const;
export type Bootloader = (typeof Bootloader)[keyof typeof Bootloader];

export const Casesensitivity = {
  Sensitive: 'SENSITIVE',
  Insensitive: 'INSENSITIVE',
  Inherit: 'INHERIT',
} as const;
export type Casesensitivity = (typeof Casesensitivity)[keyof typeof Casesensitivity];

export const CloudBackupSnapshotItemType = {
  Dir: 'dir',
  File: 'file',
} as const;
export type CloudBackupSnapshotItemType = (typeof CloudBackupSnapshotItemType)[keyof typeof CloudBackupSnapshotItemType];

export const CloudSyncCreateDirection = {
  Push: 'PUSH',
  Pull: 'PULL',
} as const;
export type CloudSyncCreateDirection = (typeof CloudSyncCreateDirection)[keyof typeof CloudSyncCreateDirection];

export const CloudSyncCreateDirectionInput = {
  Push: 'PUSH',
  Pull: 'PULL',
} as const;
export type CloudSyncCreateDirectionInput = (typeof CloudSyncCreateDirectionInput)[keyof typeof CloudSyncCreateDirectionInput];

export const CloudTaskAttributesEncryption = {
  Null: null,
  Aes256: 'AES256',
} as const;
export type CloudTaskAttributesEncryption = (typeof CloudTaskAttributesEncryption)[keyof typeof CloudTaskAttributesEncryption];

export const CloudTaskAttributesEncryptionInput = {
  Null: null,
  Aes256: 'AES256',
} as const;
export type CloudTaskAttributesEncryptionInput = (typeof CloudTaskAttributesEncryptionInput)[keyof typeof CloudTaskAttributesEncryptionInput];

export const Code = {
  Normal: 'NORMAL',
  Error: 'ERROR',
} as const;
export type Code = (typeof Code)[keyof typeof Code];

export const Compression = {
  On: 'ON',
  Off: 'OFF',
  Lz4: 'LZ4',
  Gzip: 'GZIP',
  Gzip1: 'GZIP-1',
  Gzip9: 'GZIP-9',
  Zstd: 'ZSTD',
  ZstdFast: 'ZSTD-FAST',
  Zle: 'ZLE',
  Lzjb: 'LZJB',
  Zstd1: 'ZSTD-1',
  Zstd2: 'ZSTD-2',
  Zstd3: 'ZSTD-3',
  Zstd4: 'ZSTD-4',
  Zstd5: 'ZSTD-5',
  Zstd6: 'ZSTD-6',
  Zstd7: 'ZSTD-7',
  Zstd8: 'ZSTD-8',
  Zstd9: 'ZSTD-9',
  Zstd10: 'ZSTD-10',
  Zstd11: 'ZSTD-11',
  Zstd12: 'ZSTD-12',
  Zstd13: 'ZSTD-13',
  Zstd14: 'ZSTD-14',
  Zstd15: 'ZSTD-15',
  Zstd16: 'ZSTD-16',
  Zstd17: 'ZSTD-17',
  Zstd18: 'ZSTD-18',
  Zstd19: 'ZSTD-19',
  ZstdFast1: 'ZSTD-FAST-1',
  ZstdFast2: 'ZSTD-FAST-2',
  ZstdFast3: 'ZSTD-FAST-3',
  ZstdFast4: 'ZSTD-FAST-4',
  ZstdFast5: 'ZSTD-FAST-5',
  ZstdFast6: 'ZSTD-FAST-6',
  ZstdFast7: 'ZSTD-FAST-7',
  ZstdFast8: 'ZSTD-FAST-8',
  ZstdFast9: 'ZSTD-FAST-9',
  ZstdFast10: 'ZSTD-FAST-10',
  ZstdFast20: 'ZSTD-FAST-20',
  ZstdFast30: 'ZSTD-FAST-30',
  ZstdFast40: 'ZSTD-FAST-40',
  ZstdFast50: 'ZSTD-FAST-50',
  ZstdFast60: 'ZSTD-FAST-60',
  ZstdFast70: 'ZSTD-FAST-70',
  ZstdFast80: 'ZSTD-FAST-80',
  ZstdFast90: 'ZSTD-FAST-90',
  ZstdFast100: 'ZSTD-FAST-100',
  ZstdFast500: 'ZSTD-FAST-500',
  ZstdFast1000: 'ZSTD-FAST-1000',
  Inherit: 'INHERIT',
} as const;
export type Compression = (typeof Compression)[keyof typeof Compression];

export const CorePingRemoteTypeInput = {
  Icmp: 'ICMP',
  Icmpv4: 'ICMPV4',
  Icmpv6: 'ICMPV6',
} as const;
export type CorePingRemoteTypeInput = (typeof CorePingRemoteTypeInput)[keyof typeof CorePingRemoteTypeInput];

export const Credentials = {
  UnixSocket: 'UNIX_SOCKET',
  LoginPassword: 'LOGIN_PASSWORD',
  LoginTwofactor: 'LOGIN_TWOFACTOR',
  LoginOnetimePassword: 'LOGIN_ONETIME_PASSWORD',
  ApiKey: 'API_KEY',
  Token: 'TOKEN',
  TruenasNode: 'TRUENAS_NODE',
} as const;
export type Credentials = (typeof Credentials)[keyof typeof Credentials];

export const DeviceGetInfoOtherTypeInput = {
  Serial: 'SERIAL',
  Gpu: 'GPU',
} as const;
export type DeviceGetInfoOtherTypeInput = (typeof DeviceGetInfoOtherTypeInput)[keyof typeof DeviceGetInfoOtherTypeInput];

export const DiskDetailsTypeInput = {
  Used: 'USED',
  Unused: 'UNUSED',
  Both: 'BOTH',
} as const;
export type DiskDetailsTypeInput = (typeof DiskDetailsTypeInput)[keyof typeof DiskDetailsTypeInput];

export const DiskWipeModeInput = {
  Quick: 'QUICK',
  Full: 'FULL',
  FullRandom: 'FULL_RANDOM',
} as const;
export type DiskWipeModeInput = (typeof DiskWipeModeInput)[keyof typeof DiskWipeModeInput];

export const DockerStatusInfoStatusInput = {
  Pending: 'PENDING',
  Running: 'RUNNING',
  Stopped: 'STOPPED',
  Initializing: 'INITIALIZING',
  Stopping: 'STOPPING',
  Unconfigured: 'UNCONFIGURED',
  Failed: 'FAILED',
  Migrating: 'MIGRATING',
  MigrationFailed: 'MIGRATION_FAILED',
} as const;
export type DockerStatusInfoStatusInput = (typeof DockerStatusInfoStatusInput)[keyof typeof DockerStatusInfoStatusInput];

export const Enclosure2SetSlotStatusStatusInput = {
  Clear: 'CLEAR',
  On: 'ON',
  Off: 'OFF',
} as const;
export type Enclosure2SetSlotStatusStatusInput = (typeof Enclosure2SetSlotStatusStatusInput)[keyof typeof Enclosure2SetSlotStatusStatusInput];

export const Endpoint = {
  OvhEu: 'ovh-eu',
  OvhCa: 'ovh-ca',
  OvhUs: 'ovh-us',
  KimsufiEu: 'kimsufi-eu',
  KimsufiCa: 'kimsufi-ca',
  SoyoustartEu: 'soyoustart-eu',
  SoyoustartCa: 'soyoustart-ca',
} as const;
export type Endpoint = (typeof Endpoint)[keyof typeof Endpoint];

export const Exec = {
  On: 'ON',
  Off: 'OFF',
  Inherit: 'INHERIT',
} as const;
export type Exec = (typeof Exec)[keyof typeof Exec];

export const Feature = {
  Dedup: 'DEDUP',
  Fibrechannel: 'FIBRECHANNEL',
  Vm: 'VM',
} as const;
export type Feature = (typeof Feature)[keyof typeof Feature];

export const FilesystemDirEntryType = {
  Directory: 'DIRECTORY',
  File: 'FILE',
  Symlink: 'SYMLINK',
  Other: 'OTHER',
} as const;
export type FilesystemDirEntryType = (typeof FilesystemDirEntryType)[keyof typeof FilesystemDirEntryType];

export const Function = {
  Resilver: 'RESILVER',
  Scrub: 'SCRUB',
} as const;
export type Function = (typeof Function)[keyof typeof Function];

export const GetDisplayDeviceType = {
  Spice: 'SPICE',
  Vnc: 'VNC',
} as const;
export type GetDisplayDeviceType = (typeof GetDisplayDeviceType)[keyof typeof GetDisplayDeviceType];

export const Hddstandby = {
  AlwaysOn: 'ALWAYS ON',
  '5': '5',
  '10': '10',
  '20': '20',
  '30': '30',
  '60': '60',
  '120': '120',
  '180': '180',
  '240': '240',
  '300': '300',
  '330': '330',
} as const;
export type Hddstandby = (typeof Hddstandby)[keyof typeof Hddstandby];

export const InitShutdownScriptCreateType = {
  Command: 'COMMAND',
  Script: 'SCRIPT',
} as const;
export type InitShutdownScriptCreateType = (typeof InitShutdownScriptCreateType)[keyof typeof InitShutdownScriptCreateType];

export const InitShutdownScriptCreateTypeInput = {
  Command: 'COMMAND',
  Script: 'SCRIPT',
} as const;
export type InitShutdownScriptCreateTypeInput = (typeof InitShutdownScriptCreateTypeInput)[keyof typeof InitShutdownScriptCreateTypeInput];

export const InterfaceCreateAliasTypeInput = {
  Inet: 'INET',
  Inet6: 'INET6',
} as const;
export type InterfaceCreateAliasTypeInput = (typeof InterfaceCreateAliasTypeInput)[keyof typeof InterfaceCreateAliasTypeInput];

export const InterfaceCreateTypeInput = {
  Bridge: 'BRIDGE',
  LinkAggregation: 'LINK_AGGREGATION',
  Vlan: 'VLAN',
} as const;
export type InterfaceCreateTypeInput = (typeof InterfaceCreateTypeInput)[keyof typeof InterfaceCreateTypeInput];

export const Iotype = {
  Native: 'NATIVE',
  Threads: 'THREADS',
  IoUring: 'IO_URING',
} as const;
export type Iotype = (typeof Iotype)[keyof typeof Iotype];

export const IpmiChassisIdentifyVerb = {
  On: 'ON',
  Off: 'OFF',
} as const;
export type IpmiChassisIdentifyVerb = (typeof IpmiChassisIdentifyVerb)[keyof typeof IpmiChassisIdentifyVerb];

export const IscsiExtentCreateType = {
  Disk: 'DISK',
  File: 'FILE',
} as const;
export type IscsiExtentCreateType = (typeof IscsiExtentCreateType)[keyof typeof IscsiExtentCreateType];

export const IscsiExtentCreateTypeInput = {
  Disk: 'DISK',
  File: 'FILE',
} as const;
export type IscsiExtentCreateTypeInput = (typeof IscsiExtentCreateTypeInput)[keyof typeof IscsiExtentCreateTypeInput];

export const IscsiTargetCreateMode = {
  Iscsi: 'ISCSI',
  Fc: 'FC',
  Both: 'BOTH',
} as const;
export type IscsiTargetCreateMode = (typeof IscsiTargetCreateMode)[keyof typeof IscsiTargetCreateMode];

export const IscsiTargetCreateModeInput = {
  Iscsi: 'ISCSI',
  Fc: 'FC',
  Both: 'BOTH',
} as const;
export type IscsiTargetCreateModeInput = (typeof IscsiTargetCreateModeInput)[keyof typeof IscsiTargetCreateModeInput];

export const KeychainCredentialEntryType = {
  SshKeyPair: 'SSH_KEY_PAIR',
  SshCredentials: 'SSH_CREDENTIALS',
} as const;
export type KeychainCredentialEntryType = (typeof KeychainCredentialEntryType)[keyof typeof KeychainCredentialEntryType];

export const KeychainCredentialEntryTypeInput = {
  SshKeyPair: 'SSH_KEY_PAIR',
  SshCredentials: 'SSH_CREDENTIALS',
} as const;
export type KeychainCredentialEntryTypeInput = (typeof KeychainCredentialEntryTypeInput)[keyof typeof KeychainCredentialEntryTypeInput];

export const Level = {
  Info: 'INFO',
  Notice: 'NOTICE',
  Warning: 'WARNING',
  Error: 'ERROR',
  Critical: 'CRITICAL',
  Alert: 'ALERT',
  Emergency: 'EMERGENCY',
} as const;
export type Level = (typeof Level)[keyof typeof Level];

export const Name = {
  Cpu: 'cpu',
  Cputemp: 'cputemp',
  Disk: 'disk',
  Interface: 'interface',
  Load: 'load',
  Processes: 'processes',
  Memory: 'memory',
  Uptime: 'uptime',
  Arcactualrate: 'arcactualrate',
  Arcrate: 'arcrate',
  Arcsize: 'arcsize',
  Arcresult: 'arcresult',
  Disktemp: 'disktemp',
  Upscharge: 'upscharge',
  Upsruntime: 'upsruntime',
  Upsvoltage: 'upsvoltage',
  Upscurrent: 'upscurrent',
  Upsfrequency: 'upsfrequency',
  Upsload: 'upsload',
  Upstemperature: 'upstemperature',
} as const;
export type Name = (typeof Name)[keyof typeof Name];

export const NFS4ACEType = {
  Allow: 'ALLOW',
  Deny: 'DENY',
} as const;
export type NFS4ACEType = (typeof NFS4ACEType)[keyof typeof NFS4ACEType];

export const NFS4ACETypeInput = {
  Allow: 'ALLOW',
  Deny: 'DENY',
} as const;
export type NFS4ACETypeInput = (typeof NFS4ACETypeInput)[keyof typeof NFS4ACETypeInput];

export const Policy = {
  Immediately: 'IMMEDIATELY',
  Hourly: 'HOURLY',
  Daily: 'DAILY',
  Never: 'NEVER',
} as const;
export type Policy = (typeof Policy)[keyof typeof Policy];

export const PoolCreateChecksum = {
  On: 'ON',
  Off: 'OFF',
  Fletcher2: 'FLETCHER2',
  Fletcher4: 'FLETCHER4',
  Sha256: 'SHA256',
  Sha512: 'SHA512',
  Skein: 'SKEIN',
  Edonr: 'EDONR',
  Blake3: 'BLAKE3',
  Null: null,
} as const;
export type PoolCreateChecksum = (typeof PoolCreateChecksum)[keyof typeof PoolCreateChecksum];

export const PoolCreateDeduplication = {
  On: 'ON',
  Verify: 'VERIFY',
  Off: 'OFF',
  Null: null,
} as const;
export type PoolCreateDeduplication = (typeof PoolCreateDeduplication)[keyof typeof PoolCreateDeduplication];

export const PoolCreateTopologyDataVdevDRAIDTypeInput = {
  Draid1: 'DRAID1',
  Draid2: 'DRAID2',
  Draid3: 'DRAID3',
} as const;
export type PoolCreateTopologyDataVdevDRAIDTypeInput = (typeof PoolCreateTopologyDataVdevDRAIDTypeInput)[keyof typeof PoolCreateTopologyDataVdevDRAIDTypeInput];

export const PoolDatasetCreateFilesystemAcltypeInput = {
  Off: 'OFF',
  Nfsv4: 'NFSV4',
  Posix: 'POSIX',
  Inherit: 'INHERIT',
} as const;
export type PoolDatasetCreateFilesystemAcltypeInput = (typeof PoolDatasetCreateFilesystemAcltypeInput)[keyof typeof PoolDatasetCreateFilesystemAcltypeInput];

export const PoolDatasetCreateFilesystemChecksum = {
  On: 'ON',
  Off: 'OFF',
  Fletcher2: 'FLETCHER2',
  Fletcher4: 'FLETCHER4',
  Sha256: 'SHA256',
  Sha512: 'SHA512',
  Skein: 'SKEIN',
  Edonr: 'EDONR',
  Blake3: 'BLAKE3',
  Inherit: 'INHERIT',
} as const;
export type PoolDatasetCreateFilesystemChecksum = (typeof PoolDatasetCreateFilesystemChecksum)[keyof typeof PoolDatasetCreateFilesystemChecksum];

export const PoolDatasetCreateFilesystemDeduplication = {
  On: 'ON',
  Verify: 'VERIFY',
  Off: 'OFF',
  Inherit: 'INHERIT',
} as const;
export type PoolDatasetCreateFilesystemDeduplication = (typeof PoolDatasetCreateFilesystemDeduplication)[keyof typeof PoolDatasetCreateFilesystemDeduplication];

export const PoolDatasetCreateFilesystemReadonlyInput = {
  On: 'ON',
  Off: 'OFF',
  Inherit: 'INHERIT',
} as const;
export type PoolDatasetCreateFilesystemReadonlyInput = (typeof PoolDatasetCreateFilesystemReadonlyInput)[keyof typeof PoolDatasetCreateFilesystemReadonlyInput];

export const PoolDatasetDeleteResult = {
  Null: null,
  True: true,
} as const;
export type PoolDatasetDeleteResult = (typeof PoolDatasetDeleteResult)[keyof typeof PoolDatasetDeleteResult];

export const PoolScanStateInput = {
  Scanning: 'SCANNING',
  Finished: 'FINISHED',
  Canceled: 'CANCELED',
} as const;
export type PoolScanStateInput = (typeof PoolScanStateInput)[keyof typeof PoolScanStateInput];

export const PoolSnapshotEntryPropertyFieldsSource = {
  None: 'NONE',
  Default: 'DEFAULT',
  Local: 'LOCAL',
  Temporary: 'TEMPORARY',
  Inherited: 'INHERITED',
  Received: 'RECEIVED',
} as const;
export type PoolSnapshotEntryPropertyFieldsSource = (typeof PoolSnapshotEntryPropertyFieldsSource)[keyof typeof PoolSnapshotEntryPropertyFieldsSource];

export const Protocol = {
  Http: 'HTTP',
  Https: 'HTTPS',
} as const;
export type Protocol = (typeof Protocol)[keyof typeof Protocol];

export const Purpose = {
  DefaultShare: 'DEFAULT_SHARE',
  LegacyShare: 'LEGACY_SHARE',
  TimemachineShare: 'TIMEMACHINE_SHARE',
  MultiprotocolShare: 'MULTIPROTOCOL_SHARE',
  TimeLockedShare: 'TIME_LOCKED_SHARE',
  PrivateDatasetsShare: 'PRIVATE_DATASETS_SHARE',
  ExternalShare: 'EXTERNAL_SHARE',
  VeeamRepositoryShare: 'VEEAM_REPOSITORY_SHARE',
} as const;
export type Purpose = (typeof Purpose)[keyof typeof Purpose];

export const Readonly = {
  Set: 'SET',
  Require: 'REQUIRE',
  Ignore: 'IGNORE',
} as const;
export type Readonly = (typeof Readonly)[keyof typeof Readonly];

export const ReplicationCountEligibleManualSnapshotsTransport = {
  Ssh: 'SSH',
  SshNetcat: 'SSH+NETCAT',
  Local: 'LOCAL',
} as const;
export type ReplicationCountEligibleManualSnapshotsTransport = (typeof ReplicationCountEligibleManualSnapshotsTransport)[keyof typeof ReplicationCountEligibleManualSnapshotsTransport];

export const ReplicationCountEligibleManualSnapshotsTransportInput = {
  Ssh: 'SSH',
  SshNetcat: 'SSH+NETCAT',
  Local: 'LOCAL',
} as const;
export type ReplicationCountEligibleManualSnapshotsTransportInput = (typeof ReplicationCountEligibleManualSnapshotsTransportInput)[keyof typeof ReplicationCountEligibleManualSnapshotsTransportInput];

export const ReplicationCreateReadonlyInput = {
  Set: 'SET',
  Require: 'REQUIRE',
  Ignore: 'IGNORE',
} as const;
export type ReplicationCreateReadonlyInput = (typeof ReplicationCreateReadonlyInput)[keyof typeof ReplicationCreateReadonlyInput];

export const Resolution = {
  '1920x1200': '1920x1200',
  '1920x1080': '1920x1080',
  '1600x1200': '1600x1200',
  '1600x900': '1600x900',
  '1400x1050': '1400x1050',
  '1280x1024': '1280x1024',
  '1280x720': '1280x720',
  '1024x768': '1024x768',
  '800x600': '800x600',
  '640x480': '640x480',
} as const;
export type Resolution = (typeof Resolution)[keyof typeof Resolution];

export const Rpm = {
  Unknown: 'UNKNOWN',
  Ssd: 'SSD',
  '5400': '5400',
  '7200': '7200',
  '10000': '10000',
  '15000': '15000',
} as const;
export type Rpm = (typeof Rpm)[keyof typeof Rpm];

export const RsyncTaskCreateDirection = {
  Pull: 'PULL',
  Push: 'PUSH',
} as const;
export type RsyncTaskCreateDirection = (typeof RsyncTaskCreateDirection)[keyof typeof RsyncTaskCreateDirection];

export const RsyncTaskCreateDirectionInput = {
  Pull: 'PULL',
  Push: 'PUSH',
} as const;
export type RsyncTaskCreateDirectionInput = (typeof RsyncTaskCreateDirectionInput)[keyof typeof RsyncTaskCreateDirectionInput];

export const RsyncTaskCreateMode = {
  Module: 'MODULE',
  Ssh: 'SSH',
} as const;
export type RsyncTaskCreateMode = (typeof RsyncTaskCreateMode)[keyof typeof RsyncTaskCreateMode];

export const RsyncTaskCreateModeInput = {
  Module: 'MODULE',
  Ssh: 'SSH',
} as const;
export type RsyncTaskCreateModeInput = (typeof RsyncTaskCreateModeInput)[keyof typeof RsyncTaskCreateModeInput];

export const Schema = {
  Rfc2307: 'RFC2307',
  Rfc2307bis: 'RFC2307BIS',
} as const;
export type Schema = (typeof Schema)[keyof typeof Schema];

export const Security = {
  Plain: 'PLAIN',
  Ssl: 'SSL',
  Tls: 'TLS',
} as const;
export type Security = (typeof Security)[keyof typeof Security];

export const Serialspeed = {
  '9600': '9600',
  '19200': '19200',
  '38400': '38400',
  '57600': '57600',
  '115200': '115200',
} as const;
export type Serialspeed = (typeof Serialspeed)[keyof typeof Serialspeed];

export const Service = {
  Middleware: 'MIDDLEWARE',
  Smb: 'SMB',
  Sudo: 'SUDO',
  System: 'SYSTEM',
} as const;
export type Service = (typeof Service)[keyof typeof Service];

export const ServiceControlVerb = {
  Start: 'START',
  Stop: 'STOP',
  Restart: 'RESTART',
  Reload: 'RELOAD',
} as const;
export type ServiceControlVerb = (typeof ServiceControlVerb)[keyof typeof ServiceControlVerb];

export const SharingSMBEntryPurposeInput = {
  DefaultShare: 'DEFAULT_SHARE',
  LegacyShare: 'LEGACY_SHARE',
  TimemachineShare: 'TIMEMACHINE_SHARE',
  MultiprotocolShare: 'MULTIPROTOCOL_SHARE',
  TimeLockedShare: 'TIME_LOCKED_SHARE',
  PrivateDatasetsShare: 'PRIVATE_DATASETS_SHARE',
  ExternalShare: 'EXTERNAL_SHARE',
  VeeamRepositoryShare: 'VEEAM_REPOSITORY_SHARE',
  FcpShare: 'FCP_SHARE',
} as const;
export type SharingSMBEntryPurposeInput = (typeof SharingSMBEntryPurposeInput)[keyof typeof SharingSMBEntryPurposeInput];

export const SharingSMBEntryPurposeInput2 = {
  DefaultShare: 'DEFAULT_SHARE',
  LegacyShare: 'LEGACY_SHARE',
  TimemachineShare: 'TIMEMACHINE_SHARE',
  MultiprotocolShare: 'MULTIPROTOCOL_SHARE',
  TimeLockedShare: 'TIME_LOCKED_SHARE',
  PrivateDatasetsShare: 'PRIVATE_DATASETS_SHARE',
  ExternalShare: 'EXTERNAL_SHARE',
  VeeamRepositoryShare: 'VEEAM_REPOSITORY_SHARE',
} as const;
export type SharingSMBEntryPurposeInput2 = (typeof SharingSMBEntryPurposeInput2)[keyof typeof SharingSMBEntryPurposeInput2];

export const Shutdown = {
  Lowbatt: 'LOWBATT',
  Batt: 'BATT',
} as const;
export type Shutdown = (typeof Shutdown)[keyof typeof Shutdown];

export const SMBEntryEncryption = {
  Default: 'DEFAULT',
  Negotiate: 'NEGOTIATE',
  Desired: 'DESIRED',
  Required: 'REQUIRED',
} as const;
export type SMBEntryEncryption = (typeof SMBEntryEncryption)[keyof typeof SMBEntryEncryption];

export const SMBEntryEncryptionInput = {
  Default: 'DEFAULT',
  Negotiate: 'NEGOTIATE',
  Desired: 'DESIRED',
  Required: 'REQUIRED',
} as const;
export type SMBEntryEncryptionInput = (typeof SMBEntryEncryptionInput)[keyof typeof SMBEntryEncryptionInput];

export const Snapdev = {
  Hidden: 'HIDDEN',
  Visible: 'VISIBLE',
  Inherit: 'INHERIT',
} as const;
export type Snapdev = (typeof Snapdev)[keyof typeof Snapdev];

export const Snapdir = {
  Disabled: 'DISABLED',
  Visible: 'VISIBLE',
  Hidden: 'HIDDEN',
  Inherit: 'INHERIT',
} as const;
export type Snapdir = (typeof Snapdir)[keyof typeof Snapdir];

export const SourceInput = {
  None: 'NONE',
  Default: 'DEFAULT',
  Local: 'LOCAL',
  Temporary: 'TEMPORARY',
  Inherited: 'INHERITED',
  Received: 'RECEIVED',
} as const;
export type SourceInput = (typeof SourceInput)[keyof typeof SourceInput];

export const SourceValueType = {
  None: 'NONE',
  Default: 'DEFAULT',
  Temporary: 'TEMPORARY',
  Local: 'LOCAL',
  Inherited: 'INHERITED',
  Received: 'RECEIVED',
} as const;
export type SourceValueType = (typeof SourceValueType)[keyof typeof SourceValueType];

export const State = {
  Crashed: 'crashed',
  Created: 'created',
  Exited: 'exited',
  Running: 'running',
  Starting: 'starting',
} as const;
export type State = (typeof State)[keyof typeof State];

export const Status = {
  Pending: 'PENDING',
  Running: 'RUNNING',
  Stopped: 'STOPPED',
  Initializing: 'INITIALIZING',
  Stopping: 'STOPPING',
  Unconfigured: 'UNCONFIGURED',
  Failed: 'FAILED',
} as const;
export type Status = (typeof Status)[keyof typeof Status];

export const STIGType = {
  '0': 0,
  '1': 1,
} as const;
export type STIGType = (typeof STIGType)[keyof typeof STIGType];

export const SupportNewTicketCommunityTypeInput = {
  Bug: 'BUG',
  Feature: 'FEATURE',
} as const;
export type SupportNewTicketCommunityTypeInput = (typeof SupportNewTicketCommunityTypeInput)[keyof typeof SupportNewTicketCommunityTypeInput];

export const Sync = {
  Standard: 'STANDARD',
  Always: 'ALWAYS',
  Disabled: 'DISABLED',
  Inherit: 'INHERIT',
} as const;
export type Sync = (typeof Sync)[keyof typeof Sync];

export const Sysloglevel = {
  FEmerg: 'F_EMERG',
  FAlert: 'F_ALERT',
  FCrit: 'F_CRIT',
  FErr: 'F_ERR',
  FWarning: 'F_WARNING',
  FNotice: 'F_NOTICE',
  FInfo: 'F_INFO',
  FDebug: 'F_DEBUG',
} as const;
export type Sysloglevel = (typeof Sysloglevel)[keyof typeof Sysloglevel];

export const SyslogServerTransport = {
  Udp: 'UDP',
  Tcp: 'TCP',
  Tls: 'TLS',
} as const;
export type SyslogServerTransport = (typeof SyslogServerTransport)[keyof typeof SyslogServerTransport];

export const SyslogServerTransportInput = {
  Udp: 'UDP',
  Tcp: 'TCP',
  Tls: 'TLS',
} as const;
export type SyslogServerTransportInput = (typeof SyslogServerTransportInput)[keyof typeof SyslogServerTransportInput];

export const SystemProductTypeResult = {
  CommunityEdition: 'COMMUNITY_EDITION',
  Enterprise: 'ENTERPRISE',
} as const;
export type SystemProductTypeResult = (typeof SystemProductTypeResult)[keyof typeof SystemProductTypeResult];

export const SystemStateResult = {
  Booting: 'BOOTING',
  Ready: 'READY',
  ShuttingDown: 'SHUTTING_DOWN',
} as const;
export type SystemStateResult = (typeof SystemStateResult)[keyof typeof SystemStateResult];

export const Tag = {
  Owner: 'owner@',
  Group: 'group@',
  Everyone: 'everyone@',
  User: 'USER',
  'GROUP': 'GROUP',
} as const;
export type Tag = (typeof Tag)[keyof typeof Tag];

export const Target = {
  Ws: 'WS',
  Cli: 'CLI',
  Rest: 'REST',
} as const;
export type Target = (typeof Target)[keyof typeof Target];

export const Time = {
  Local: 'LOCAL',
  Utc: 'UTC',
} as const;
export type Time = (typeof Time)[keyof typeof Time];

export const TruecommandConfigChangedEventFieldsStatus = {
  Connected: 'CONNECTED',
  Connecting: 'CONNECTING',
  Disabled: 'DISABLED',
  Failed: 'FAILED',
} as const;
export type TruecommandConfigChangedEventFieldsStatus = (typeof TruecommandConfigChangedEventFieldsStatus)[keyof typeof TruecommandConfigChangedEventFieldsStatus];

export const TruecommandConfigChangedEventFieldsStatusInput = {
  Connected: 'CONNECTED',
  Connecting: 'CONNECTING',
  Disabled: 'DISABLED',
  Failed: 'FAILED',
} as const;
export type TruecommandConfigChangedEventFieldsStatusInput = (typeof TruecommandConfigChangedEventFieldsStatusInput)[keyof typeof TruecommandConfigChangedEventFieldsStatusInput];

export const TunableCreateType = {
  Sysctl: 'SYSCTL',
  Udev: 'UDEV',
  Zfs: 'ZFS',
} as const;
export type TunableCreateType = (typeof TunableCreateType)[keyof typeof TunableCreateType];

export const TunableCreateTypeInput = {
  Sysctl: 'SYSCTL',
  Udev: 'UDEV',
  Zfs: 'ZFS',
} as const;
export type TunableCreateTypeInput = (typeof TunableCreateTypeInput)[keyof typeof TunableCreateTypeInput];

export const Unixcharset = {
  Utf8: 'UTF-8',
  Gb2312: 'GB2312',
  HzGb2312: 'HZ-GB-2312',
  Cp1361: 'CP1361',
  Big5: 'BIG5',
  Big5hkscs: 'BIG5HKSCS',
  Cp037: 'CP037',
  Cp273: 'CP273',
  Cp424: 'CP424',
  Cp437: 'CP437',
  Cp500: 'CP500',
  Cp775: 'CP775',
  Cp850: 'CP850',
  Cp852: 'CP852',
  Cp855: 'CP855',
  Cp857: 'CP857',
  Cp858: 'CP858',
  Cp860: 'CP860',
  Cp861: 'CP861',
  Cp862: 'CP862',
  Cp863: 'CP863',
  Cp864: 'CP864',
  Cp865: 'CP865',
  Cp866: 'CP866',
  Cp869: 'CP869',
  Cp932: 'CP932',
  Cp949: 'CP949',
  Cp950: 'CP950',
  Cp1026: 'CP1026',
  Cp1125: 'CP1125',
  Cp1140: 'CP1140',
  Cp1250: 'CP1250',
  Cp1251: 'CP1251',
  Cp1252: 'CP1252',
  Cp1253: 'CP1253',
  Cp1254: 'CP1254',
  Cp1255: 'CP1255',
  Cp1256: 'CP1256',
  Cp1257: 'CP1257',
  Cp1258: 'CP1258',
  EucJis2004: 'EUC_JIS_2004',
  EucJisx0213: 'EUC_JISX0213',
  EucJp: 'EUC_JP',
  EucKr: 'EUC_KR',
  Gb18030: 'GB18030',
  Gbk: 'GBK',
  Hz: 'HZ',
  Iso2022Jp: 'ISO2022_JP',
  Iso2022Jp1: 'ISO2022_JP_1',
  Iso2022Jp2: 'ISO2022_JP_2',
  Iso2022Jp2004: 'ISO2022_JP_2004',
  Iso2022Jp3: 'ISO2022_JP_3',
  Iso2022JpExt: 'ISO2022_JP_EXT',
  Iso2022Kr: 'ISO2022_KR',
  Iso88591: 'ISO8859_1',
  Iso88592: 'ISO8859_2',
  Iso88593: 'ISO8859_3',
  Iso88594: 'ISO8859_4',
  Iso88595: 'ISO8859_5',
  Iso88596: 'ISO8859_6',
  Iso88597: 'ISO8859_7',
  Iso88598: 'ISO8859_8',
  Iso88599: 'ISO8859_9',
  Iso885910: 'ISO8859_10',
  Iso885911: 'ISO8859_11',
  Iso885913: 'ISO8859_13',
  Iso885914: 'ISO8859_14',
  Iso885915: 'ISO8859_15',
  Iso885916: 'ISO8859_16',
  Johab: 'JOHAB',
  Koi8R: 'KOI8_R',
  Kz1048: 'KZ1048',
  Latin1: 'LATIN_1',
  MacCyrillic: 'MAC_CYRILLIC',
  MacGreek: 'MAC_GREEK',
  MacIceland: 'MAC_ICELAND',
  MacLatin2: 'MAC_LATIN2',
  MacRoman: 'MAC_ROMAN',
  MacTurkish: 'MAC_TURKISH',
  Ptcp154: 'PTCP154',
  ShiftJis: 'SHIFT_JIS',
  ShiftJis2004: 'SHIFT_JIS_2004',
  ShiftJisx0213: 'SHIFT_JISX0213',
  Tis620: 'TIS_620',
  Utf16: 'UTF_16',
  Utf16Be: 'UTF_16_BE',
  Utf16Le: 'UTF_16_LE',
} as const;
export type Unixcharset = (typeof Unixcharset)[keyof typeof Unixcharset];

export const UPSEntryMode = {
  Master: 'MASTER',
  Slave: 'SLAVE',
} as const;
export type UPSEntryMode = (typeof UPSEntryMode)[keyof typeof UPSEntryMode];

export const UPSEntryModeInput = {
  Master: 'MASTER',
  Slave: 'SLAVE',
} as const;
export type UPSEntryModeInput = (typeof UPSEntryModeInput)[keyof typeof UPSEntryModeInput];

export const Username = {
  Root: 'root',
  TruenasAdmin: 'truenas_admin',
} as const;
export type Username = (typeof Username)[keyof typeof Username];

export const Vendor = {
  Nextcloud: 'NEXTCLOUD',
  Owncloud: 'OWNCLOUD',
  Sharepoint: 'SHAREPOINT',
  Other: 'OTHER',
} as const;
export type Vendor = (typeof Vendor)[keyof typeof Vendor];

export const VMDiskDeviceType = {
  Ahci: 'AHCI',
  Virtio: 'VIRTIO',
} as const;
export type VMDiskDeviceType = (typeof VMDiskDeviceType)[keyof typeof VMDiskDeviceType];

export const VMDiskDeviceTypeInput = {
  Ahci: 'AHCI',
  Virtio: 'VIRTIO',
} as const;
export type VMDiskDeviceTypeInput = (typeof VMDiskDeviceTypeInput)[keyof typeof VMDiskDeviceTypeInput];

export const VMWareEntryStateStateInput = {
  Pending: 'PENDING',
  Success: 'SUCCESS',
  Error: 'ERROR',
  Blocked: 'BLOCKED',
} as const;
export type VMWareEntryStateStateInput = (typeof VMWareEntryStateStateInput)[keyof typeof VMWareEntryStateStateInput];

export const VMWareMatchDatastoresWithDatasetsResultFilesystemType = {
  Filesystem: 'FILESYSTEM',
  Volume: 'VOLUME',
} as const;
export type VMWareMatchDatastoresWithDatasetsResultFilesystemType = (typeof VMWareMatchDatastoresWithDatasetsResultFilesystemType)[keyof typeof VMWareMatchDatastoresWithDatasetsResultFilesystemType];

export const Volblocksize = {
  '512': '512',
  '512B': '512B',
  '1K': '1K',
  '2K': '2K',
  '4K': '4K',
  '8K': '8K',
  '16K': '16K',
  '32K': '32K',
  '64K': '64K',
  '128K': '128K',
} as const;
export type Volblocksize = (typeof Volblocksize)[keyof typeof Volblocksize];

export const When = {
  Preinit: 'PREINIT',
  Postinit: 'POSTINIT',
  Shutdown: 'SHUTDOWN',
} as const;
export type When = (typeof When)[keyof typeof When];

export const ZfsTierRewriteJobEntryStatusInput = {
  Complete: 'COMPLETE',
  Running: 'RUNNING',
  Queued: 'QUEUED',
  Cancelled: 'CANCELLED',
  Stopped: 'STOPPED',
  Error: 'ERROR',
} as const;
export type ZfsTierRewriteJobEntryStatusInput = (typeof ZfsTierRewriteJobEntryStatusInput)[keyof typeof ZfsTierRewriteJobEntryStatusInput];

export type AppContainerResponse = Record<string, ContainerDetails>;

export type AppGPUResponse = Record<string, GPU>;

export type BaseCredentialData = Record<string, never>;

export type CatalogTrainInfo = Record<string, CatalogAppInfo>;

export type DockerBackupInfo = Record<string, BackupInfo>;

export type EmptyDict = Record<string, never>;

export type Enclosure2Entry = Record<string, unknown>;

export type Enclosure2QueryResultItem = Record<string, unknown>;

export type SystemReadyAddedEvent = Record<string, never>;

export type SystemShutdownAddedEvent = Record<string, never>;

export type USBPassthroughInfo = Record<string, USBPassthroughDevice>;

export type VeeamRepositoryOpt = Record<string, never>;

export type VMBootloaderOvmfChoicesResult = Record<string, unknown>;

export type VMCpuModelChoicesResult = Record<string, unknown>;

export type VMDeviceBindChoicesResult = Record<string, unknown>;

export type VMDeviceDiskChoices = Record<string, unknown>;

export type VMDeviceNicAttachChoicesResult = Record<string, unknown>;

export type VMDevicePassthroughInfo = Record<string, VMDevicePassthroughDevice>;

export type VMDeviceUsbControllerChoicesResult = Record<string, unknown>;

export type VMGuestArchitectureAndMachineChoicesResult = Record<string, unknown>;

export interface ACLTemplateAddedEvent {
  id: number;
  fields: ACLTemplateEntryInput;
}
export interface ACLTemplateEntryInput {
  id: number;
  builtin: boolean;
  name: string;
  acltype: ACLTemplateEntryAcltypeInput;
  acl: NFS4ACEInput[] | POSIXACE[];
  comment?: string;
}
export interface NFS4ACEInput {
  tag: Tag;
  type: NFS4ACETypeInput;
  perms: NFS4ACE_AdvancedPerms | NFS4ACE_BasicPerms;
  flags: NFS4ACE_AdvancedFlags | NFS4ACE_BasicFlags;
  id?: number | null;
  who?: string | null;
}
export interface NFS4ACE_AdvancedPerms {
  READ_DATA?: boolean;
  WRITE_DATA?: boolean;
  APPEND_DATA?: boolean;
  READ_NAMED_ATTRS?: boolean;
  WRITE_NAMED_ATTRS?: boolean;
  EXECUTE?: boolean;
  DELETE?: boolean;
  DELETE_CHILD?: boolean;
  READ_ATTRIBUTES?: boolean;
  WRITE_ATTRIBUTES?: boolean;
  READ_ACL?: boolean;
  WRITE_ACL?: boolean;
  WRITE_OWNER?: boolean;
  SYNCHRONIZE?: boolean;
}
export interface NFS4ACE_BasicPerms {
  BASIC: "FULL_CONTROL" | "MODIFY" | "READ" | "TRAVERSE";
}
export interface NFS4ACE_AdvancedFlags {
  FILE_INHERIT?: boolean;
  DIRECTORY_INHERIT?: boolean;
  NO_PROPAGATE_INHERIT?: boolean;
  INHERIT_ONLY?: boolean;
  INHERITED?: boolean;
}
export interface NFS4ACE_BasicFlags {
  BASIC: Basic;
}
export interface POSIXACE {
  tag: "USER_OBJ" | "GROUP_OBJ" | "OTHER" | "MASK" | "USER" | "GROUP";
  perms: POSIXACE_Perms;
  default: boolean;
  id?: number | null;
  who?: string | null;
}
export interface POSIXACE_Perms {
  READ: boolean;
  WRITE: boolean;
  EXECUTE: boolean;
}
export interface ACLTemplateByPathArgs {
  path?: string;
  "query-filters"?: unknown[];
  "query-options"?: QueryOptionsModel;
  "format-options"?: AclTemplateFormatOptions;
}
export interface QueryOptionsModel {
  extra?: {
    [k: string]: unknown;
  };
  order_by?: string[];
  select?: (string | unknown[])[];
  count?: boolean;
  get?: boolean;
  offset?: number;
  limit?: number;
  force_sql_filters?: boolean;
}
export interface AclTemplateFormatOptions {
  canonicalize?: boolean;
  ensure_builtins?: boolean;
  resolve_names?: boolean;
}
export interface ACLTemplateChangedEvent {
  id: number;
  fields: ACLTemplateEntryInput;
}
export interface AclTemplateCreate {
  name: string;
  acltype: ACLTemplateEntryAcltypeInput;
  acl: NFS4ACEInput[] | POSIXACE[];
  comment?: string;
}
export interface ACLTemplateEntry {
  id: number;
  builtin: boolean;
  name: string;
  acltype: Acltype;
  acl: NFS4ACE[] | POSIXACE[];
  comment?: string;
}
export interface NFS4ACE {
  tag: Tag;
  type: NFS4ACEType;
  perms: NFS4ACE_AdvancedPerms | NFS4ACE_BasicPerms;
  flags: NFS4ACE_AdvancedFlags | NFS4ACE_BasicFlags;
  id?: number | null;
  who?: string | null;
}
export interface ACLTemplateQueryResultItem {
  id?: number;
  builtin?: boolean;
  name?: string;
  acltype?: Acltype;
  acl?: NFS4ACE[] | POSIXACE[];
  comment?: string;
}
export interface ACLTemplateRemovedEvent {
  id: number;
}
export interface AclTemplateUpdate {
  name?: string;
  acltype?: ACLTemplateEntryAcltypeInput;
  acl?: NFS4ACEInput[] | POSIXACE[];
  comment?: string;
}
export interface ACMEDNSAuthenticatorAttributeSchema {
  _name_: string;
  title: string;
  _required_: boolean;
  [k: string]: unknown;
}
export interface ACMEDNSAuthenticatorSchema {
  key: string;
  schema: ACMEDNSAuthenticatorAttributeSchema;
}
export interface ACMEDNSAuthenticatorUpdate {
  attributes?: CloudFlareSchema | DigitalOceanSchema | OVHSchema | Route53Schema | ShellSchema;
  name?: string;
}
export interface CloudFlareSchema {
  authenticator: "cloudflare";
  cloudflare_email?: string | null;
  api_key?: string | null;
  api_token?: string | null;
}
export interface DigitalOceanSchema {
  authenticator: "digitalocean";
  digitalocean_token: string;
}
export interface OVHSchema {
  authenticator: "OVH";
  application_key: string;
  application_secret: string;
  consumer_key: string;
  endpoint: Endpoint;
}
export interface Route53Schema {
  authenticator: "route53";
  access_key_id: string;
  secret_access_key: string;
}
export interface ShellSchema {
  authenticator: "shell";
  script: string;
  user?: string;
  timeout?: number;
  delay?: number;
}
export interface ActiveDirectoryConfig {
  hostname: string;
  domain: string;
  idmap?: PrimaryDomainIdmap;
  site?: string | null;
  computer_account_ou?: string | null;
  use_default_domain?: boolean;
  enable_trusted_domains?: boolean;
  trusted_domains?: (AD_Idmap | LDAP_Idmap | RFC2307_Idmap | RID_Idmap)[];
}
export interface PrimaryDomainIdmap {
  builtin?: BuiltinDomainTdb;
  idmap_domain?: AD_Idmap | LDAP_Idmap | RFC2307_Idmap | RID_Idmap;
}
export interface BuiltinDomainTdb {
  name?: string | null;
  range_low?: number;
  range_high?: number;
}
export interface AD_Idmap {
  name?: string | null;
  range_low?: number;
  range_high?: number;
  idmap_backend: "AD";
  schema_mode: "RFC2307" | "SFU" | "SFU20";
  unix_primary_group?: boolean;
  unix_nss_info?: boolean;
}
export interface LDAP_Idmap {
  name?: string | null;
  range_low?: number;
  range_high?: number;
  idmap_backend: "LDAP";
  ldap_base_dn: string;
  ldap_user_dn: string;
  ldap_user_dn_password: string;
  ldap_url: string;
  readonly?: boolean;
  validate_certificates?: boolean;
}
export interface RFC2307_Idmap {
  name?: string | null;
  range_low?: number;
  range_high?: number;
  idmap_backend: "RFC2307";
  ldap_url: string;
  ldap_user_dn: string;
  ldap_user_dn_password: string;
  bind_path_user: string;
  bind_path_group: string;
  user_cn?: boolean;
  ldap_realm?: boolean;
  validate_certificates?: boolean;
}
export interface RID_Idmap {
  name?: string | null;
  range_low?: number;
  range_high?: number;
  idmap_backend: "RID";
  sssd_compat?: boolean;
}
export interface ActiveDirectoryConfigInput {
  service_type: "ACTIVEDIRECTORY";
  hostname: string;
  domain: string;
  idmap?: PrimaryDomainIdmap;
  site?: string | null;
  computer_account_ou?: string | null;
  use_default_domain?: boolean;
  enable_trusted_domains?: boolean;
  trusted_domains?: (AD_Idmap | LDAP_Idmap | RFC2307_Idmap | RID_Idmap)[];
}
export interface AddressPool {
  base: string;
  size: number;
}
export interface Aggregations {
  min: {
    [k: string]: unknown;
  };
  mean: {
    [k: string]: unknown;
  };
  max: {
    [k: string]: unknown;
  };
}
export interface Alert {
  uuid: string;
  source: string;
  klass: string;
  args: unknown;
  node: string;
  key: string;
  datetime: {$date: number};
  last_occurrence: {$date: number};
  dismissed: boolean;
  mail: unknown;
  text: string;
  id: string;
  level: string;
  formatted: string | null;
  one_shot: boolean;
}
export interface AlertCategory {
  id: string;
  title: string;
  classes: AlertCategoryClass[];
}
export interface AlertCategoryClass {
  id: string;
  title: string;
  level: string;
  proactive_support: boolean;
}
export interface AlertClassConfiguration {
  level?: Level;
  policy?: Policy;
  proactive_support?: boolean;
}
export interface AlertClassesEntry {
  id: number;
  classes: {
    [k: string]: AlertClassConfiguration;
  };
}
export interface AlertClassesUpdate {
  classes?: {
    [k: string]: AlertClassConfiguration;
  };
}
export interface AlertListAddedEvent {
  id: number;
  fields: Alert;
}
export interface AlertListChangedEvent {
  id: number;
  fields: Alert;
}
export interface AlertListRemovedEvent {
  id: number;
}
export interface AlertServiceAddedEvent {
  id: number;
  fields: AlertServiceEntry;
}
export interface AlertServiceEntry {
  name: string;
  attributes:
    | AWSSNSServiceModel
    | InfluxDBServiceModel
    | MailServiceModel
    | MattermostServiceModel
    | OpsGenieServiceModel
    | PagerDutyServiceModel
    | SlackServiceModel
    | SNMPTrapServiceModel
    | TelegramServiceModel
    | VictorOpsServiceModel;
  level: Level;
  enabled?: boolean;
  id: number;
  type__title: string;
}
export interface AWSSNSServiceModel {
  type: "AWSSNS";
  region: string;
  topic_arn: string;
  aws_access_key_id: string;
  aws_secret_access_key: string;
}
export interface InfluxDBServiceModel {
  type: "InfluxDB";
  host: string;
  username: string;
  password: string;
  database: string;
  series_name: string;
}
export interface MailServiceModel {
  type: "Mail";
  email?: string;
}
export interface MattermostServiceModel {
  type: "Mattermost";
  url: string;
  username: string;
  channel?: string;
  icon_url?: "" | string;
}
export interface OpsGenieServiceModel {
  type: "OpsGenie";
  api_key: string;
  api_url?: "" | string;
}
export interface PagerDutyServiceModel {
  type: "PagerDuty";
  service_key: string;
  client_name: string;
}
export interface SlackServiceModel {
  type: "Slack";
  url: string;
}
export interface SNMPTrapServiceModel {
  type: "SNMPTrap";
  host: string;
  port: number;
  v3: boolean;
  community?: string | null;
  v3_username?: string | null;
  v3_authkey?: string | null;
  v3_privkey?: string | null;
  v3_authprotocol?: null | "MD5" | "SHA" | "128SHA224" | "192SHA256" | "256SHA384" | "384SHA512";
  v3_privprotocol?:
    null | "DES" | "3DESEDE" | "AESCFB128" | "AESCFB192" | "AESCFB256" | "AESBLUMENTHALCFB192" | "AESBLUMENTHALCFB256";
}
export interface TelegramServiceModel {
  type: "Telegram";
  bot_token: string;
  /**
   * @minItems 1
   */
  chat_ids: [number, ...number[]];
}
export interface VictorOpsServiceModel {
  type: "VictorOps";
  api_key: string;
  routing_key: string;
}
export interface AlertServiceChangedEvent {
  id: number;
  fields: AlertServiceEntry;
}
export interface AlertServiceCreate {
  name: string;
  attributes:
    | AWSSNSServiceModel
    | InfluxDBServiceModel
    | MailServiceModel
    | MattermostServiceModel
    | OpsGenieServiceModel
    | PagerDutyServiceModel
    | SlackServiceModel
    | SNMPTrapServiceModel
    | TelegramServiceModel
    | VictorOpsServiceModel;
  level: Level;
  enabled?: boolean;
}
export interface AlertServiceQueryResultItem {
  name?: string;
  attributes?:
    | AWSSNSServiceModel
    | InfluxDBServiceModel
    | MailServiceModel
    | MattermostServiceModel
    | OpsGenieServiceModel
    | PagerDutyServiceModel
    | SlackServiceModel
    | SNMPTrapServiceModel
    | TelegramServiceModel
    | VictorOpsServiceModel;
  level?: Level;
  enabled?: boolean;
  id?: number;
  type__title?: string;
}
export interface AlertServiceRemovedEvent {
  id: number;
}
export interface ApiKeyAddedEvent {
  id: number;
  fields: ApiKeyEntryInput;
}
export interface ApiKeyEntryInput {
  id: number;
  name: string;
  username: string | null;
  user_identifier: number | string;
  iterations: number;
  salt: string;
  stored_key: string;
  server_key: string;
  created_at: {$date: number};
  expires_at?: {$date: number} | null;
  local: boolean;
  revoked: boolean;
  revoked_reason: string | null;
}
export interface ApiKeyChangedEvent {
  id: number;
  fields: ApiKeyEntryInput;
}
export interface ApiKeyCreate {
  name: string;
  username: string;
  expires_at?: {$date: number} | null;
}
export interface APIKeyCredentialData {
  username: string;
  login_id: string;
  login_at: {$date: number};
  api_key: APIKeySessionData;
}
export interface APIKeySessionData {
  id: number;
  name: string;
}
export interface ApiKeyEntry {
  id: number;
  name: string;
  username: string | null;
  user_identifier: number | string;
  keyhash: string;
  created_at: {$date: number};
  expires_at?: {$date: number} | null;
  local: boolean;
  revoked: boolean;
  revoked_reason: string | null;
}
export interface ApiKeyEntryWithKey {
  id: number;
  name: string;
  username: string | null;
  user_identifier: number | string;
  keyhash: string;
  created_at: {$date: number};
  expires_at?: {$date: number} | null;
  local: boolean;
  revoked: boolean;
  revoked_reason: string | null;
  key: string;
}
export interface ApiKeyQueryResultItem {
  id?: number;
  name?: string;
  username?: string | null;
  user_identifier?: number | string;
  keyhash?: string;
  created_at?: {$date: number};
  expires_at?: {$date: number} | null;
  local?: boolean;
  revoked?: boolean;
  revoked_reason?: string | null;
}
export interface ApiKeyRemovedEvent {
  id: number;
}
export interface ApiKeyUpdate {
  name?: string;
  expires_at?: {$date: number} | null;
  reset?: boolean;
}
export interface AppActiveWorkloads {
  containers: number;
  used_ports: UsedPorts[];
  used_host_ips: string[];
  container_details: AppContainerDetails[];
  volumes: AppVolumes[];
  images: string[];
  networks: AppNetworks[];
}
export interface UsedPorts {
  container_port: number;
  protocol: string;
  host_ports: HostPorts[];
}
export interface HostPorts {
  host_port: number;
  host_ip: string;
}
export interface AppContainerDetails {
  id: string;
  service_name: string;
  image: string;
  port_config: UsedPorts[];
  state: State;
  volume_mounts: AppVolumes[];
}
export interface AppVolumes {
  source: string;
  destination: string;
  mode: string;
  type: string;
}
export interface AppNetworks {
  Name: string;
  Id: string;
  Labels: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface AppActiveWorkloadsInput {
  containers: number;
  used_ports: UsedPorts[];
  used_host_ips: string[];
  container_details: AppContainerDetailsInput[];
  volumes: AppVolumes[];
  images: string[];
  networks: AppNetworks[];
}
export interface AppContainerDetailsInput {
  id: string;
  service_name: string;
  image: string;
  port_config: UsedPorts[];
  state: AppContainerDetailsStateInput;
  volume_mounts: AppVolumes[];
}
export interface AppAddedEvent {
  id: string;
  fields: AppEntryInput;
}
export interface AppEntryInput {
  name: string;
  id: string;
  state: "CRASHED" | "DEPLOYING" | "ERROR" | "RUNNING" | "STOPPED" | "STOPPING";
  error_reason?: ("METADATA_MISSING" | "METADATA_UNREADABLE" | "METADATA_INCOMPLETE") | null;
  upgrade_available: boolean;
  latest_version: string | null;
  latest_app_version: string | null;
  image_updates_available: boolean;
  custom_app: boolean;
  migrated: boolean;
  human_version: string | null;
  version: string | null;
  metadata: {
    [k: string]: unknown;
  };
  active_workloads: AppActiveWorkloadsInput;
  notes: string | null;
  action_required: boolean;
  portals: {
    [k: string]: unknown;
  };
  version_details?: {
    [k: string]: unknown;
  } | null;
  config?: {
    [k: string]: unknown;
  } | null;
}
export interface AppAvailableItem {
  app_readme: string | null;
  categories: string[];
  description: string;
  healthy: boolean;
  healthy_error?: string | null;
  home: string;
  location: string;
  latest_version: string | null;
  latest_app_version: string | null;
  latest_human_version: string | null;
  last_update: {$date: number} | null;
  name: string;
  recommended: boolean;
  title: string;
  maintainers: Maintainer[];
  tags: string[];
  screenshots: string[];
  sources: string[];
  icon_url?: string | null;
  catalog: string;
  installed: boolean;
  train: string;
  popularity_rank: number | null;
  [k: string]: unknown;
}
export interface Maintainer {
  name: string;
  email: string;
  url: string | null;
}
export interface AppAvailableItemQueryResultItem {
  app_readme?: string | null;
  categories?: string[];
  description?: string;
  healthy?: boolean;
  healthy_error?: string | null;
  home?: string;
  location?: string;
  latest_version?: string | null;
  latest_app_version?: string | null;
  latest_human_version?: string | null;
  last_update?: {$date: number} | null;
  name?: string;
  recommended?: boolean;
  title?: string;
  maintainers?: Maintainer[];
  tags?: string[];
  screenshots?: string[];
  sources?: string[];
  icon_url?: string | null;
  catalog?: string;
  installed?: boolean;
  train?: string;
  popularity_rank?: number | null;
  [k: string]: unknown;
}
export interface AppCertificate {
  id: number;
  name: string;
}
export interface AppChangedEvent {
  id: string;
  fields: AppEntryInput;
}
export interface AppContainerIDOptions {
  alive_only?: boolean;
}
export interface AppContainerLogsFollowTailEventSourceArgs {
  tail_lines?: number | null;
  app_name: string;
  container_id: string;
}
export interface AppContainerLogsFollowTailEventSourceEvent {
  data: string;
  timestamp: string | null;
}
export interface AppContainerLogsFollowTailEventSourceEvent2 {
  fields: AppContainerLogsFollowTailEventSourceEvent;
}
export interface AppCreateArgs {
  custom_app?: boolean;
  values?: {
    [k: string]: unknown;
  };
  custom_compose_config?: {
    [k: string]: unknown;
  };
  custom_compose_config_string?: string;
  catalog_app?: string | null;
  app_name: string;
  train?: string;
  version?: string;
}
export interface AppDelete {
  remove_images?: boolean;
  remove_ix_volumes?: boolean;
  force_remove_ix_volumes?: boolean;
  force_remove_custom_app?: boolean;
}
export interface AppEntry {
  name: string;
  id: string;
  state: "CRASHED" | "DEPLOYING" | "RUNNING" | "STOPPED" | "STOPPING";
  upgrade_available: boolean;
  latest_version: string | null;
  image_updates_available: boolean;
  custom_app: boolean;
  migrated: boolean;
  human_version: string;
  version: string;
  metadata: {
    [k: string]: unknown;
  };
  active_workloads: AppActiveWorkloads;
  notes: string | null;
  portals: {
    [k: string]: unknown;
  };
  version_details?: {
    [k: string]: unknown;
  } | null;
  config?: {
    [k: string]: unknown;
  } | null;
}
export interface AppImageAuthConfig {
  username: string;
  password: string;
  registry_uri?: string | null;
}
export interface AppImageDeleteOptions {
  force?: boolean;
}
export interface AppImageDockerhubRateLimitResult {
  total_pull_limit?: number | null;
  total_time_limit_in_secs?: number | null;
  remaining_pull_limit?: number | null;
  remaining_time_limit_in_secs?: number | null;
  error?: string | null;
}
export interface AppImageEntry {
  id: string;
  repo_tags: string[];
  repo_digests: string[];
  size: number;
  dangling: boolean;
  update_available: boolean;
  created: string;
  author: string;
  comment: string;
  parsed_repo_tags?: AppImageParsedRepoTags[] | null;
}
export interface AppImageParsedRepoTags {
  reference: string;
  image: string;
  tag: string;
  registry: string;
  complete_tag: string;
  reference_is_digest: boolean;
}
export interface AppImagePullArgs {
  auth_config?: AppImageAuthConfig | null;
  image: string;
}
export interface AppImageQueryResultItem {
  id?: string;
  repo_tags?: string[];
  repo_digests?: string[];
  size?: number;
  dangling?: boolean;
  update_available?: boolean;
  created?: string;
  author?: string;
  comment?: string;
  parsed_repo_tags?: AppImageParsedRepoTags[] | null;
}
export interface AppInfo {
  id: string;
  name: string;
  state: string;
}
export interface AppLatestItem {
  app_readme: string | null;
  categories: string[];
  description: string;
  healthy: boolean;
  healthy_error?: string | null;
  home: string;
  location: string;
  latest_version: string | null;
  latest_app_version: string | null;
  latest_human_version: string | null;
  last_update: {$date: number} | null;
  name: string;
  recommended: boolean;
  title: string;
  maintainers: Maintainer[];
  tags: string[];
  screenshots: string[];
  sources: string[];
  icon_url?: string | null;
  catalog: string;
  installed: boolean;
  train: string;
  popularity_rank: number | null;
  [k: string]: unknown;
}
export interface AppLatestItemQueryResultItem {
  app_readme?: string | null;
  categories?: string[];
  description?: string;
  healthy?: boolean;
  healthy_error?: string | null;
  home?: string;
  location?: string;
  latest_version?: string | null;
  latest_app_version?: string | null;
  latest_human_version?: string | null;
  last_update?: {$date: number} | null;
  name?: string;
  recommended?: boolean;
  title?: string;
  maintainers?: Maintainer[];
  tags?: string[];
  screenshots?: string[];
  sources?: string[];
  icon_url?: string | null;
  catalog?: string;
  installed?: boolean;
  train?: string;
  popularity_rank?: number | null;
  [k: string]: unknown;
}
export interface AppPullImages {
  redeploy?: boolean;
}
export interface AppQueryResultItem {
  name?: string;
  id?: string;
  state?: "CRASHED" | "DEPLOYING" | "RUNNING" | "STOPPED" | "STOPPING";
  upgrade_available?: boolean;
  latest_version?: string | null;
  image_updates_available?: boolean;
  custom_app?: boolean;
  migrated?: boolean;
  human_version?: string;
  version?: string;
  metadata?: {
    [k: string]: unknown;
  };
  active_workloads?: AppActiveWorkloads;
  notes?: string | null;
  portals?: {
    [k: string]: unknown;
  };
  version_details?: {
    [k: string]: unknown;
  } | null;
  config?: {
    [k: string]: unknown;
  } | null;
}
export interface AppRegistryCreate {
  name: string;
  description?: string | null;
  username: string;
  password: string;
  uri?: string;
}
export interface AppRegistryEntry {
  id: number;
  name: string;
  description?: string | null;
  username: string;
  password: string;
  uri: string;
}
export interface AppRegistryQueryResultItem {
  id?: number;
  name?: string;
  description?: string | null;
  username?: string;
  password?: string;
  uri?: string;
}
export interface AppRegistryUpdate {
  name?: string;
  description?: string | null;
  username?: string;
  password?: string;
  uri?: string;
}
export interface AppRemovedEvent {
  id: string;
}
export interface AppRollbackOptions {
  app_version: string;
  rollback_snapshot?: boolean;
}
export interface AppsIxVolumeEntry {
  app_name: string;
  name: string;
}
export interface AppsIxVolumeQueryResultItem {
  app_name?: string;
  name?: string;
}
export interface AppStatsEventSourceArgs {
  interval?: number;
}
export interface AppStatsEventSourceEvent {
  fields: AppStatsEventSourceEventItem[];
}
export interface AppStatsEventSourceEventItem {
  app_name: string;
  cpu_usage: number;
  memory: number;
  networks: AppStatsEventSourceEventItemNetwork[];
  blkio: AppStatsEventSourceEventItemBlkio;
}
export interface AppStatsEventSourceEventItemNetwork {
  interface_name: string;
  rx_bytes: number;
  tx_bytes: number;
}
export interface AppStatsEventSourceEventItemBlkio {
  read: number;
  write: number;
}
export interface AppUpdate {
  values?: {
    [k: string]: unknown;
  };
  custom_compose_config?: {
    [k: string]: unknown;
  };
  custom_compose_config_string?: string;
}
export interface AppUpgradeSummaryResult {
  latest_version: string;
  latest_human_version: string;
  upgrade_version: string;
  upgrade_human_version: string;
  available_versions_for_upgrade: AppVersionInfo[];
  changelog: string | null;
}
export interface AppVersionInfo {
  version: string;
  human_version: string;
}
export interface AuditDownloadReportArgs {
  report_name: string;
}
export interface AuditEntry {
  id: number;
  retention: number;
  reservation: number;
  quota: number;
  quota_fill_warning: number;
  quota_fill_critical: number;
  remote_logging_enabled: boolean;
  space: AuditEntrySpace;
  enabled_services: AuditEntryEnabledServices;
}
export interface AuditEntrySpace {
  used: number;
  used_by_dataset: number;
  used_by_reservation: number;
  used_by_snapshots: number;
  available: number;
}
export interface AuditEntryEnabledServices {
  MIDDLEWARE: unknown[];
  SMB: unknown[];
  SUDO: string[];
}
export interface AuditExport {
  services?: ("MIDDLEWARE" | "SMB" | "SUDO" | "SYSTEM")[];
  "query-filters"?: unknown[];
  "query-options"?: QueryOptionsModel;
  remote_controller?: boolean;
  export_format?: "CSV" | "JSON" | "YAML";
}
export interface AuditQuery {
  services?: ("MIDDLEWARE" | "SMB" | "SUDO" | "SYSTEM")[];
  "query-filters"?: unknown[];
  "query-options"?: QueryOptionsModel;
  remote_controller?: boolean;
}
export interface AuditQueryResultItem {
  audit_id?: string | number | null;
  message_timestamp?: number;
  timestamp?: {$date: number};
  address?: string;
  username?: string;
  session?: string | number | null;
  service?: Service;
  service_data?: {
    [k: string]: unknown;
  } | null;
  event?: string;
  event_data?: {
    [k: string]: unknown;
  } | null;
  success?: boolean;
}
export interface AuditUpdate {
  retention?: number;
  reservation?: number;
  quota?: number;
  quota_fill_warning?: number;
  quota_fill_critical?: number;
}
export interface AuthApiKeyPlain {
  mechanism: "API_KEY_PLAIN";
  username: string;
  api_key: string;
  login_options?: AuthCommonOptions;
}
export interface AuthCommonOptions {
  user_info?: boolean;
}
export interface AuthGenerateOnetimePasswordArgs {
  username: string;
}
export interface AuthMeResult {
  pw_name: string;
  pw_gecos: string;
  pw_dir: string;
  pw_shell: string;
  pw_uid: number;
  pw_gid: number;
  grouplist: number[] | null;
  sid: string | null;
  source: AuthMeSource;
  local: boolean;
  attributes: {
    [k: string]: unknown;
  };
  two_factor_config: {
    [k: string]: unknown;
  };
  privilege: {
    [k: string]: unknown;
  };
  account_attributes: string[];
}
export interface AuthOTPToken {
  mechanism: "OTP_TOKEN";
  otp_token: string;
  login_options?: AuthCommonOptions;
}
export interface AuthPasswordPlain {
  mechanism: "PASSWORD_PLAIN";
  username: string;
  password: string;
  login_options?: AuthCommonOptions;
}
export interface AuthRespAuthErr {
  response_type: "AUTH_ERR";
}
export interface AuthRespAuthRedirect {
  response_type: "REDIRECT";
  urls: string[];
}
export interface AuthRespExpired {
  response_type: "EXPIRED";
}
export interface AuthRespOTPRequired {
  response_type: "OTP_REQUIRED";
  username: string;
}
export interface AuthRespSuccess {
  response_type: "SUCCESS";
  user_info: AuthUserInfo | null;
  authenticator: Authenticator;
}
export interface AuthUserInfo {
  pw_name: string;
  pw_gecos: string;
  pw_dir: string;
  pw_shell: string;
  pw_uid: number;
  pw_gid: number;
  grouplist: number[] | null;
  sid: string | null;
  source: AuthMeSource;
  local: boolean;
  attributes: {
    [k: string]: unknown;
  };
  two_factor_config: {
    [k: string]: unknown;
  };
  privilege: {
    [k: string]: unknown;
  };
  account_attributes: string[];
}
export interface AuthSessionsAddedEvent {
  fields: AuthSessionsEntry;
}
export interface AuthSessionsEntry {
  id: string;
  current: boolean;
  internal: boolean;
  origin: string;
  credentials: Credentials;
  credentials_data: BaseCredentialData | UserCredentialData | APIKeyCredentialData | TokenCredentialData;
  created_at: {$date: number};
  secure_transport: boolean;
}
export interface UserCredentialData {
  username: string;
  login_id: string;
  login_at: {$date: number};
}
export interface TokenCredentialData {
  parent: TokenParentCredentialsData;
  login_id: string;
  username: string | null;
}
export interface TokenParentCredentialsData {
  credentials: "UNIX_SOCKET" | "LOGIN_PASSWORD" | "LOGIN_TWOFACTOR" | "API_KEY" | "TOKEN" | "TRUENAS_NODE";
  credentials_data: BaseCredentialData | UserCredentialData | APIKeyCredentialData | TokenCredentialData;
}
export interface AuthSessionsQueryResultItem {
  id?: string;
  current?: boolean;
  internal?: boolean;
  origin?: string;
  credentials?: Credentials;
  credentials_data?: BaseCredentialData | UserCredentialData | APIKeyCredentialData | TokenCredentialData;
  created_at?: {$date: number};
  secure_transport?: boolean;
}
export interface AuthSessionsRemovedEvent {
  fields: AuthSessionsRemovedEventFields;
}
export interface AuthSessionsRemovedEventFields {
  id: string;
}
export interface AuthTokenPlain {
  mechanism: "TOKEN_PLAIN";
  token: string;
  login_options?: AuthCommonOptions;
}
export interface AzureBlobCredentialsModel {
  type: "AZUREBLOB";
  account: string;
  key: string;
  endpoint?: "" | string;
}
export interface B2CredentialsModel {
  type: "B2";
  account: string;
  key: string;
}
export interface BackupInfo {
  name: string;
  apps: AppInfo[];
  snapshot_name: string;
  created_on: string;
  backup_path: string;
}
export interface BasicConstraintsModel {
  enabled?: boolean;
  ca?: boolean;
  extension_critical?: boolean;
}
export interface BasicConstraintsModelInput {
  ca?: boolean;
  enabled?: boolean;
  path_length?: number | null;
  extension_critical?: boolean;
}
export interface BootAttachOptions {
  expand?: boolean;
}
export interface BootEnvironmentActivateArgs {
  id: string;
}
export interface BootEnvironmentAddedEvent {
  id: string;
  fields: BootEnvironmentEntry;
}
export interface BootEnvironmentEntry {
  id: string;
  dataset: string;
  active: boolean;
  activated: boolean;
  created: {$date: number};
  used_bytes: number;
  used: string;
  keep: boolean;
  can_activate: boolean;
}
export interface BootEnvironmentChangedEvent {
  id: string;
  fields: BootEnvironmentEntry;
}
export interface BootEnvironmentCloneArgs {
  id: string;
  target: string;
}
export interface BootEnvironmentDestroyArgs {
  id: string;
}
export interface BootEnvironmentKeepArgs {
  id: string;
  value: boolean;
}
export interface BootEnvironmentQueryResultItem {
  id?: string;
  dataset?: string;
  active?: boolean;
  activated?: boolean;
  created?: {$date: number};
  used_bytes?: number;
  used?: string;
  keep?: boolean;
  can_activate?: boolean;
}
export interface BootEnvironmentRemovedEvent {
  id: string;
}
export interface BootGetState {
  name: string;
  status: string;
  path: string;
  scan: {
    [k: string]: unknown;
  } | null;
  expand: {
    [k: string]: unknown;
  } | null;
  is_upgraded?: boolean;
  healthy: boolean;
  warning: boolean;
  status_code: string | null;
  status_detail: string | null;
  size: number | null;
  allocated: number | null;
  free: number | null;
  freeing: number | null;
  dedup_table_size: number | null;
  dedup_table_quota: string | null;
  fragmentation: string | null;
  size_str: string | null;
  allocated_str: string | null;
  free_str: string | null;
  freeing_str: string | null;
  autotrim: {
    [k: string]: unknown;
  };
  topology: PoolTopology | null;
}
export interface PoolTopology {
  data: unknown[];
  log: unknown[];
  cache: unknown[];
  spare: unknown[];
  special: unknown[];
  dedup: unknown[];
}
export interface BoxCredentialsModel {
  type: "BOX";
  client_id?: string;
  client_secret?: string;
  token: string;
}
export interface CatalogAppInfo {
  app_readme: string | null;
  categories: string[];
  description: string;
  healthy: boolean;
  healthy_error?: string | null;
  home: string;
  location: string;
  latest_version: string | null;
  latest_app_version: string | null;
  latest_human_version: string | null;
  last_update: {$date: number} | null;
  name: string;
  recommended: boolean;
  title: string;
  maintainers: Maintainer[];
  tags: string[];
  screenshots: string[];
  sources: string[];
  icon_url?: string | null;
  [k: string]: unknown;
}
export interface CatalogAppsArgs {
  cache?: boolean;
  cache_only?: boolean;
  retrieve_all_trains?: boolean;
  trains?: string[];
}
export interface CatalogAppVersionDetails {
  train: string;
}
export interface CatalogEntry {
  id: string;
  label: string;
  preferred_trains: string[];
  location: string;
}
export interface CatalogUpdateArgs {
  preferred_trains?: string[];
}
export interface CertificateAddedEvent {
  id: number;
  fields: CertificateEntryInput;
}
export interface CertificateEntryInput {
  id: number;
  type: number;
  name: string;
  certificate: string | null;
  privatekey: string | null;
  CSR: string | null;
  acme_uri: string | null;
  domains_authenticators: {
    [k: string]: unknown;
  } | null;
  renew_days: number | null;
  acme: {
    [k: string]: unknown;
  } | null;
  add_to_trusted_store: boolean;
  root_path: string;
  certificate_path: string | null;
  privatekey_path: string | null;
  csr_path: string | null;
  cert_type: string;
  cert_type_existing: boolean;
  cert_type_CSR: boolean;
  cert_type_CA: boolean;
  chain_list: string[];
  key_length: number | null;
  key_type: string | null;
  country: string | null;
  state: string | null;
  city: string | null;
  organization: string | null;
  organizational_unit: string | null;
  common: string | null;
  san: string[] | null;
  email: string | null;
  DN: string | null;
  subject_name_hash: number | null;
  extensions: {
    [k: string]: unknown;
  };
  digest_algorithm: string | null;
  lifetime: number | null;
  from: string | null;
  until: string | null;
  serial: number | null;
  chain: boolean | null;
  fingerprint: string | null;
  expired: boolean | null;
  parsed: boolean;
}
export interface CertificateChangedEvent {
  id: number;
  fields: CertificateEntryInput;
}
export interface CertificateCreateArgs {
  name: string;
  create_type:
    | "CERTIFICATE_CREATE_IMPORTED"
    | "CERTIFICATE_CREATE_CSR"
    | "CERTIFICATE_CREATE_IMPORTED_CSR"
    | "CERTIFICATE_CREATE_ACME";
  add_to_trusted_store?: boolean;
  certificate?: string | null;
  privatekey?: string | null;
  CSR?: string | null;
  key_length?: (2048 | 4096) | null;
  key_type?: "RSA" | "EC";
  ec_curve?: "SECP256R1" | "SECP384R1" | "SECP521R1" | "ed25519";
  passphrase?: string | null;
  city?: string | null;
  common?: string | null;
  country?: string | null;
  email?: string | null;
  organization?: string | null;
  organizational_unit?: string | null;
  state?: string | null;
  digest_algorithm?: "SHA224" | "SHA256" | "SHA384" | "SHA512";
  san?: string[];
  cert_extensions?: CertificateExtensions;
  acme_directory_uri?: string | null;
  csr_id?: number | null;
  tos?: boolean | null;
  dns_mapping?: {
    [k: string]: number;
  };
  renew_days?: number;
}
export interface CertificateExtensions {
  BasicConstraints?: BasicConstraintsModelInput;
  ExtendedKeyUsage?: ExtendedKeyUsageModelInput;
  KeyUsage?: KeyUsageModel;
}
export interface ExtendedKeyUsageModelInput {
  usages?: (
    | "ANY_EXTENDED_KEY_USAGE"
    | "CERTIFICATE_TRANSPARENCY"
    | "CLIENT_AUTH"
    | "CODE_SIGNING"
    | "EMAIL_PROTECTION"
    | "IPSEC_IKE"
    | "KERBEROS_PKINIT_KDC"
    | "OCSP_SIGNING"
    | "SERVER_AUTH"
    | "SMARTCARD_LOGON"
    | "TIME_STAMPING"
  )[];
  enabled?: boolean;
  extension_critical?: boolean;
}
export interface KeyUsageModel {
  enabled?: boolean;
  digital_signature?: boolean;
  content_commitment?: boolean;
  key_encipherment?: boolean;
  data_encipherment?: boolean;
  key_agreement?: boolean;
  key_cert_sign?: boolean;
  crl_sign?: boolean;
  encipher_only?: boolean;
  decipher_only?: boolean;
  extension_critical?: boolean;
}
export interface CertificateEntry {
  id: number;
  type: number;
  name: string;
  certificate: string | null;
  privatekey: string | null;
  CSR: string | null;
  acme_uri: string | null;
  domains_authenticators: {
    [k: string]: unknown;
  } | null;
  renew_days: number | null;
  acme: {
    [k: string]: unknown;
  } | null;
  add_to_trusted_store: boolean;
  root_path: string;
  certificate_path: string | null;
  privatekey_path: string | null;
  csr_path: string | null;
  cert_type: string;
  cert_type_existing: boolean;
  cert_type_CSR: boolean;
  cert_type_CA: boolean;
  chain_list: string[];
  key_length: number | null;
  key_type: string | null;
  country: string | null;
  state: string | null;
  city: string | null;
  organization: string | null;
  organizational_unit: string | null;
  common: string | null;
  san: string[] | null;
  email: string | null;
  DN: string | null;
  subject_name_hash: number | null;
  extensions: {
    [k: string]: unknown;
  };
  digest_algorithm: string | null;
  lifetime: number | null;
  from: string | null;
  until: string | null;
  serial: number | null;
  chain: boolean | null;
  fingerprint: string | null;
  expired: boolean | null;
  parsed: boolean;
}
export interface CertificateQueryResultItem {
  id?: number;
  type?: number;
  name?: string;
  certificate?: string | null;
  privatekey?: string | null;
  CSR?: string | null;
  acme_uri?: string | null;
  domains_authenticators?: {
    [k: string]: unknown;
  } | null;
  renew_days?: number | null;
  acme?: {
    [k: string]: unknown;
  } | null;
  add_to_trusted_store?: boolean;
  root_path?: string;
  certificate_path?: string | null;
  privatekey_path?: string | null;
  csr_path?: string | null;
  cert_type?: string;
  cert_type_existing?: boolean;
  cert_type_CSR?: boolean;
  cert_type_CA?: boolean;
  chain_list?: string[];
  key_length?: number | null;
  key_type?: string | null;
  country?: string | null;
  state?: string | null;
  city?: string | null;
  organization?: string | null;
  organizational_unit?: string | null;
  common?: string | null;
  san?: string[] | null;
  email?: string | null;
  DN?: string | null;
  subject_name_hash?: number | null;
  extensions?: {
    [k: string]: unknown;
  };
  digest_algorithm?: string | null;
  lifetime?: number | null;
  from?: string | null;
  until?: string | null;
  serial?: number | null;
  chain?: boolean | null;
  fingerprint?: string | null;
  expired?: boolean | null;
  parsed?: boolean;
}
export interface CertificateRemovedEvent {
  id: number;
}
export interface CertificateUpdate {
  renew_days?: number;
  add_to_trusted_store?: boolean;
  name?: string;
}
export interface CloudBackupAddedEvent {
  id: number;
  fields: CloudBackupEntryInput;
}
export interface CloudBackupEntryInput {
  id: number;
  description?: string;
  path: string;
  dataset: string | null;
  relative_path: string | null;
  credentials: CredentialsEntryInput;
  attributes: CloudTaskAttributesInput;
  schedule?: CloudCron;
  pre_script?: string;
  post_script?: string;
  snapshot?: boolean;
  include?: string[];
  exclude?: string[];
  args?: string;
  enabled?: boolean;
  job: {
    [k: string]: unknown;
  } | null;
  locked: boolean;
  password: string;
  keep_last: number;
  transfer_setting?: "DEFAULT" | "PERFORMANCE" | "FAST_STORAGE";
  absolute_paths?: boolean;
  cache_path?: string | null;
  rate_limit?: number | null;
}
export interface CredentialsEntryInput {
  id: number;
  name: string;
  provider:
    | AzureBlobCredentialsModel
    | B2CredentialsModel
    | BoxCredentialsModel
    | DropboxCredentialsModel
    | FTPCredentialsModel
    | GoogleCloudStorageCredentialsModel
    | GoogleDriveCredentialsModel
    | GooglePhotosCredentialsModel
    | HTTPCredentialsModel
    | HubicCredentialsModel
    | MegaCredentialsModel
    | OneDriveCredentialsModel
    | PCloudCredentialsModel
    | CloudBackupS3CredentialsModelInput
    | SFTPCredentialsModel
    | StorjIxCredentialsModelInput
    | SwiftCredentialsModel
    | WebDavCredentialsModel
    | YandexCredentialsModel;
}
export interface DropboxCredentialsModel {
  type: "DROPBOX";
  client_id?: string;
  client_secret?: string;
  token: string;
}
export interface FTPCredentialsModel {
  type: "FTP";
  host: string;
  port?: number;
  user: string;
  pass: string;
}
export interface GoogleCloudStorageCredentialsModel {
  type: "GOOGLE_CLOUD_STORAGE";
  service_account_credentials: string;
}
export interface GoogleDriveCredentialsModel {
  type: "GOOGLE_DRIVE";
  client_id?: string;
  client_secret?: string;
  token: string;
  team_drive?: string;
}
export interface GooglePhotosCredentialsModel {
  type: "GOOGLE_PHOTOS";
  client_id?: string;
  client_secret?: string;
  token: string;
}
export interface HTTPCredentialsModel {
  type: "HTTP";
  url: string;
}
export interface HubicCredentialsModel {
  type: "HUBIC";
  token: string;
}
export interface MegaCredentialsModel {
  type: "MEGA";
  user: string;
  pass: string;
}
export interface OneDriveCredentialsModel {
  type: "ONEDRIVE";
  client_id?: string;
  client_secret?: string;
  token: string;
  drive_type: "PERSONAL" | "BUSINESS" | "DOCUMENT_LIBRARY";
  drive_id: string;
}
export interface PCloudCredentialsModel {
  type: "PCLOUD";
  client_id?: string;
  client_secret?: string;
  token: string;
  hostname?: string;
}
export interface CloudBackupS3CredentialsModelInput {
  type: "S3";
  access_key_id: string;
  secret_access_key: string;
  endpoint?: "" | string;
  region?: string;
  skip_region?: boolean;
  signatures_v2?: boolean;
  max_upload_parts?: number;
  provider?: string;
  force_path_style?: boolean;
  sign_accept_encoding?: boolean;
}
export interface SFTPCredentialsModel {
  type: "SFTP";
  host: string;
  port?: number;
  user: string;
  pass?: string | null;
  private_key?: number | null;
}
export interface StorjIxCredentialsModelInput {
  type: "STORJ_IX";
  access_key_id: string;
  secret_access_key: string;
  endpoint?: string;
}
export interface SwiftCredentialsModel {
  type: "OPENSTACK_SWIFT";
  user: string;
  key: string;
  auth: string;
  user_id?: string;
  domain?: string;
  tenant?: string;
  tenant_id?: string;
  tenant_domain?: string;
  region?: string;
  storage_url?: string;
  auth_token?: string;
  application_credential_id?: string;
  application_credential_name?: string;
  application_credential_secret?: string;
  auth_version: (0 | 1 | 2 | 3) | null;
  endpoint_type: ("public" | "internal" | "admin") | null;
}
export interface WebDavCredentialsModel {
  type: "WEBDAV";
  url: string;
  vendor: Vendor;
  user: string;
  pass: string;
}
export interface YandexCredentialsModel {
  type: "YANDEX";
  client_id?: string;
  client_secret?: string;
  token: string;
}
export interface CloudTaskAttributesInput {
  bucket?: string;
  folder?: string;
  fast_list?: boolean;
  bucket_policy_only?: boolean;
  chunk_size?: number;
  acknowledge_abuse?: boolean;
  region?: string;
  encryption?: CloudTaskAttributesEncryptionInput;
  storage_class?:
    | ""
    | "STANDARD"
    | "REDUCED_REDUNDANCY"
    | "STANDARD_IA"
    | "ONEZONE_IA"
    | "INTELLIGENT_TIERING"
    | "GLACIER"
    | "GLACIER_IR"
    | "DEEP_ARCHIVE";
}
export interface CloudCron {
  minute?: string;
  hour?: string;
  dom?: string;
  month?: string;
  dow?: string;
}
export interface CloudBackupChangedEvent {
  id: number;
  fields: CloudBackupEntryInput;
}
export interface CloudBackupCreate {
  description?: string;
  path: string;
  credentials: number;
  attributes: CloudTaskAttributesInput;
  schedule?: CloudCron;
  pre_script?: string;
  post_script?: string;
  snapshot?: boolean;
  include?: string[];
  exclude?: string[];
  args?: string;
  enabled?: boolean;
  password: string;
  keep_last: number;
  transfer_setting?: "DEFAULT" | "PERFORMANCE" | "FAST_STORAGE";
  absolute_paths?: boolean;
  cache_path?: string | null;
  rate_limit?: number | null;
}
export interface CloudBackupEntry {
  id: number;
  description?: string;
  path: string;
  credentials: CredentialsEntry;
  attributes: CloudTaskAttributes;
  schedule?: CloudCron;
  pre_script?: string;
  post_script?: string;
  snapshot?: boolean;
  include?: string[];
  exclude?: string[];
  args?: string;
  enabled?: boolean;
  job: {
    [k: string]: unknown;
  } | null;
  locked: boolean;
  password: string;
  keep_last: number;
  transfer_setting?: "DEFAULT" | "PERFORMANCE" | "FAST_STORAGE";
  absolute_paths?: boolean;
  cache_path?: string | null;
  rate_limit?: number | null;
}
export interface CredentialsEntry {
  id: number;
  name: string;
  provider:
    | AzureBlobCredentialsModel
    | B2CredentialsModel
    | BoxCredentialsModel
    | DropboxCredentialsModel
    | FTPCredentialsModel
    | GoogleCloudStorageCredentialsModel
    | GoogleDriveCredentialsModel
    | GooglePhotosCredentialsModel
    | HTTPCredentialsModel
    | HubicCredentialsModel
    | MegaCredentialsModel
    | OneDriveCredentialsModel
    | PCloudCredentialsModel
    | S3CredentialsModel
    | SFTPCredentialsModel
    | StorjIxCredentialsModel
    | SwiftCredentialsModel
    | WebDavCredentialsModel
    | YandexCredentialsModel;
}
export interface S3CredentialsModel {
  type: "S3";
  access_key_id: string;
  secret_access_key: string;
  endpoint?: "" | string;
  region?: string;
  skip_region?: boolean;
  signatures_v2?: boolean;
  max_upload_parts?: number;
}
export interface StorjIxCredentialsModel {
  type: "STORJ_IX";
  access_key_id: string;
  secret_access_key: string;
  endpoint?: string;
}
export interface CloudTaskAttributes {
  bucket?: string;
  folder?: string;
  fast_list?: boolean;
  bucket_policy_only?: boolean;
  chunk_size?: number;
  acknowledge_abuse?: boolean;
  region?: string;
  encryption?: CloudTaskAttributesEncryption;
  storage_class?:
    | ""
    | "STANDARD"
    | "REDUCED_REDUNDANCY"
    | "STANDARD_IA"
    | "ONEZONE_IA"
    | "INTELLIGENT_TIERING"
    | "GLACIER"
    | "GLACIER_IR"
    | "DEEP_ARCHIVE";
}
export interface CloudBackupQueryResultItem {
  id?: number;
  description?: string;
  path?: string;
  credentials?: CredentialsEntry;
  attributes?: CloudTaskAttributes;
  schedule?: CloudCron;
  pre_script?: string;
  post_script?: string;
  snapshot?: boolean;
  include?: string[];
  exclude?: string[];
  args?: string;
  enabled?: boolean;
  job?: {
    [k: string]: unknown;
  } | null;
  locked?: boolean;
  password?: string;
  keep_last?: number;
  transfer_setting?: "DEFAULT" | "PERFORMANCE" | "FAST_STORAGE";
  absolute_paths?: boolean;
  cache_path?: string | null;
  rate_limit?: number | null;
}
export interface CloudBackupRemovedEvent {
  id: number;
}
export interface CloudBackupRestoreOptions {
  exclude?: string[];
  include?: string[];
  rate_limit?: number | null;
}
export interface CloudBackupS3CredentialsModelInput2 {
  type: "S3";
  access_key_id: string;
  secret_access_key: string;
  endpoint?: "" | string;
  region?: string;
  skip_region?: boolean;
  signatures_v2?: boolean;
  max_upload_parts?: number;
}
export interface CloudBackupSnapshot {
  id: string;
  hostname: string;
  time: {$date: number};
  paths: string[];
  [k: string]: unknown;
}
export interface CloudBackupSnapshotItem {
  name: string;
  path: string;
  type: CloudBackupSnapshotItemType;
  size: number | null;
  mtime: {$date: number};
  [k: string]: unknown;
}
export interface CloudBackupSyncOptions {
  dry_run?: boolean;
  rate_limit?: number | null;
}
export interface CloudBackupUpdate {
  description?: string;
  path?: string;
  credentials?: number;
  attributes?: CloudTaskAttributesInput;
  schedule?: CloudCron;
  pre_script?: string;
  post_script?: string;
  snapshot?: boolean;
  include?: string[];
  exclude?: string[];
  args?: string;
  enabled?: boolean;
  password?: string;
  keep_last?: number;
  transfer_setting?: "DEFAULT" | "PERFORMANCE" | "FAST_STORAGE";
  cache_path?: string | null;
  rate_limit?: number | null;
}
export interface CloudCredentialCreate {
  name: string;
  provider:
    | AzureBlobCredentialsModel
    | B2CredentialsModel
    | BoxCredentialsModel
    | DropboxCredentialsModel
    | FTPCredentialsModel
    | GoogleCloudStorageCredentialsModel
    | GoogleDriveCredentialsModel
    | GooglePhotosCredentialsModel
    | HTTPCredentialsModel
    | HubicCredentialsModel
    | MegaCredentialsModel
    | OneDriveCredentialsModel
    | PCloudCredentialsModel
    | CloudBackupS3CredentialsModelInput2
    | SFTPCredentialsModel
    | StorjIxCredentialsModelInput
    | SwiftCredentialsModel
    | WebDavCredentialsModel
    | YandexCredentialsModel;
}
export interface CloudCredentialUpdate {
  name?: string;
  provider?:
    | AzureBlobCredentialsModel
    | B2CredentialsModel
    | BoxCredentialsModel
    | DropboxCredentialsModel
    | FTPCredentialsModel
    | GoogleCloudStorageCredentialsModel
    | GoogleDriveCredentialsModel
    | GooglePhotosCredentialsModel
    | HTTPCredentialsModel
    | HubicCredentialsModel
    | MegaCredentialsModel
    | OneDriveCredentialsModel
    | PCloudCredentialsModel
    | CloudBackupS3CredentialsModelInput2
    | SFTPCredentialsModel
    | StorjIxCredentialsModelInput
    | SwiftCredentialsModel
    | WebDavCredentialsModel
    | YandexCredentialsModel;
}
export interface CloudSyncAddedEvent {
  id: number;
  fields: CloudSyncEntryInput;
}
export interface CloudSyncEntryInput {
  id: number;
  description?: string;
  path: string;
  dataset: string | null;
  relative_path: string | null;
  credentials: CredentialsEntryInput;
  attributes: CloudTaskAttributesInput;
  schedule?: CloudCron;
  pre_script?: string;
  post_script?: string;
  snapshot?: boolean;
  include?: string[];
  exclude?: string[];
  args?: string;
  enabled?: boolean;
  job: {
    [k: string]: unknown;
  } | null;
  locked: boolean;
  bwlimit?: CloudSyncBwlimit[];
  transfers?: number | null;
  direction: CloudSyncCreateDirectionInput;
  transfer_mode: "SYNC" | "COPY" | "MOVE";
  encryption?: boolean;
  filename_encryption?: boolean;
  encryption_password?: string;
  encryption_salt?: string;
  create_empty_src_dirs?: boolean;
  follow_symlinks?: boolean;
}
export interface CloudSyncBwlimit {
  time: string;
  bandwidth: number | null;
}
export interface CloudSyncChangedEvent {
  id: number;
  fields: CloudSyncEntryInput;
}
export interface CloudSyncCreate {
  description?: string;
  path: string;
  credentials: number;
  attributes: CloudTaskAttributesInput;
  schedule?: CloudCron;
  pre_script?: string;
  post_script?: string;
  snapshot?: boolean;
  include?: string[];
  exclude?: string[];
  args?: string;
  enabled?: boolean;
  bwlimit?: CloudSyncBwlimit[];
  transfers?: number | null;
  direction: CloudSyncCreateDirectionInput;
  transfer_mode: "SYNC" | "COPY" | "MOVE";
  encryption?: boolean;
  filename_encryption?: boolean;
  encryption_password?: string;
  encryption_salt?: string;
  create_empty_src_dirs?: boolean;
  follow_symlinks?: boolean;
}
export interface CloudSyncEntry {
  id: number;
  description?: string;
  path: string;
  credentials: CredentialsEntry;
  attributes: CloudTaskAttributes;
  schedule?: CloudCron;
  pre_script?: string;
  post_script?: string;
  snapshot?: boolean;
  include?: string[];
  exclude?: string[];
  args?: string;
  enabled?: boolean;
  job: {
    [k: string]: unknown;
  } | null;
  locked: boolean;
  bwlimit?: CloudSyncBwlimit[];
  transfers?: number | null;
  direction: CloudSyncCreateDirection;
  transfer_mode: "SYNC" | "COPY" | "MOVE";
  encryption?: boolean;
  filename_encryption?: boolean;
  encryption_password?: string;
  encryption_salt?: string;
  create_empty_src_dirs?: boolean;
  follow_symlinks?: boolean;
}
export interface CloudSyncListDirectoryArgs {
  credentials: number;
  encryption?: boolean;
  filename_encryption?: boolean;
  encryption_password?: string;
  encryption_salt?: string;
  attributes: CloudTaskAttributesInput;
  args?: string;
}
export interface CloudSyncOneDriveListDrivesArgs {
  client_id?: string;
  client_secret?: string;
  token: string;
}
export interface CloudSyncOneDriveListDrivesDrive {
  drive_id: string;
  drive_type: "PERSONAL" | "BUSINESS" | "DOCUMENT_LIBRARY";
  name: string;
  description: string;
}
export interface CloudSyncProvider {
  name: string;
  title: string;
  credentials_oauth: string | null;
  buckets: boolean;
  bucket_title: string | null;
  task_schema: CloudSyncProviderTaskSchemaItem[];
}
export interface CloudSyncProviderTaskSchemaItem {
  property: string;
}
export interface CloudSyncQueryResultItem {
  id?: number;
  description?: string;
  path?: string;
  credentials?: CredentialsEntry;
  attributes?: CloudTaskAttributes;
  schedule?: CloudCron;
  pre_script?: string;
  post_script?: string;
  snapshot?: boolean;
  include?: string[];
  exclude?: string[];
  args?: string;
  enabled?: boolean;
  job?: {
    [k: string]: unknown;
  } | null;
  locked?: boolean;
  bwlimit?: CloudSyncBwlimit[];
  transfers?: number | null;
  direction?: CloudSyncCreateDirection;
  transfer_mode?: "SYNC" | "COPY" | "MOVE";
  encryption?: boolean;
  filename_encryption?: boolean;
  encryption_password?: string;
  encryption_salt?: string;
  create_empty_src_dirs?: boolean;
  follow_symlinks?: boolean;
}
export interface CloudSyncRemovedEvent {
  id: number;
}
export interface CloudSyncSyncOptions {
  dry_run?: boolean;
}
export interface CloudSyncUpdate {
  description?: string;
  path?: string;
  credentials?: number;
  attributes?: CloudTaskAttributesInput;
  schedule?: CloudCron;
  pre_script?: string;
  post_script?: string;
  snapshot?: boolean;
  include?: string[];
  exclude?: string[];
  args?: string;
  enabled?: boolean;
  bwlimit?: CloudSyncBwlimit[];
  transfers?: number | null;
  direction?: CloudSyncCreateDirectionInput;
  transfer_mode?: "SYNC" | "COPY" | "MOVE";
  encryption?: boolean;
  filename_encryption?: boolean;
  encryption_password?: string;
  encryption_salt?: string;
  create_empty_src_dirs?: boolean;
  follow_symlinks?: boolean;
}
export interface ConfigReset {
  reboot?: boolean;
}
export interface ConfigSave {
  secretseed?: boolean;
  pool_keys?: boolean;
  root_authorized_keys?: boolean;
}
export interface ContainerDetails {
  id: string;
  service_name: string;
  image: string;
  state: State;
}
export interface ContainersMetricsEventSourceArgs {
  interval?: number;
}
export interface ContainersMetricsEventSourceEvent {
  fields: {
    [k: string]: {
      [k: string]: unknown;
    };
  };
}
export interface CoreArpArgs {
  ip?: string | null;
  interface?: string | null;
}
export interface CoreBulkResultItem {
  job_id: number | null;
  error: string | null;
  result: unknown;
}
export interface CoreGetJobsAddedEvent {
  id: number;
  fields: CoreGetJobsItem;
}
export interface CoreGetJobsItem {
  id: number;
  message_ids: unknown[];
  method: string;
  arguments: unknown[];
  transient: boolean;
  description: string | null;
  abortable: boolean;
  logs_path: string | null;
  logs_excerpt: string | null;
  progress: CoreGetJobsItemProgress;
  result: unknown;
  result_encoding_error: unknown;
  error: string | null;
  exception: string | null;
  exc_info: CoreGetJobsItemExcInfo | null;
  state: string;
  time_started: {$date: number} | null;
  time_finished: {$date: number} | null;
  credentials: CoreGetJobsItemCredentials | null;
}
export interface CoreGetJobsItemProgress {
  percent: number | null;
  description: string | null;
  extra: unknown;
}
export interface CoreGetJobsItemExcInfo {
  repr: string | null;
  type: string | null;
  errno: number | null;
  extra: unknown;
}

/* ─────────────────────────────────────────────────────────────────────────────
 * CoreGetJobsItemInput / CoreGetJobsItemExcInfoInput — HAND-MAINTAINED,
 * as PoolDatasetEntryInput is.
 *
 * The dump gives every version's events master's models, so this version's
 * `core.get_jobs` event arms come back carrying v26's `exc_info.errname` —
 * a field 25.10 does not send. Generation therefore computes a divergent
 * payload type for the 25.10 slice and `MANIFEST.md`, which is regenerated on
 * every run, records both names as introduced here.
 *
 * The files themselves are frozen and keep the correct shape, so the names
 * would otherwise be recorded and undeclared. They are declared here, pointing
 * at what this version really sends — which is the same object on both sides.
 * See `src/generated-hand-maintained.spec.ts`.
 * ───────────────────────────────────────────────────────────────────────────*/
export type CoreGetJobsItemInput = CoreGetJobsItem;
export type CoreGetJobsItemExcInfoInput = CoreGetJobsItemExcInfo;
export interface CoreGetJobsItemCredentials {
  type: string;
  data: {
    [k: string]: unknown;
  };
}
export interface CoreGetJobsChangedEvent {
  id: number;
  fields: CoreGetJobsItem;
}
export interface CoreGetJobsItemQueryResultItem {
  id?: number;
  message_ids?: unknown[];
  method?: string;
  arguments?: unknown[];
  transient?: boolean;
  description?: string | null;
  abortable?: boolean;
  logs_path?: string | null;
  logs_excerpt?: string | null;
  progress?: CoreGetJobsItemProgress;
  result?: unknown;
  result_encoding_error?: unknown;
  error?: string | null;
  exception?: string | null;
  exc_info?: CoreGetJobsItemExcInfo | null;
  state?: string;
  time_started?: {$date: number} | null;
  time_finished?: {$date: number} | null;
  credentials?: CoreGetJobsItemCredentials | null;
}
export interface CoreOptions {
  legacy_jobs?: boolean;
  private_methods?: boolean;
  py_exceptions?: boolean;
  [k: string]: unknown;
}
export interface CorePingRemoteArgs {
  type?: CorePingRemoteTypeInput;
  hostname: string;
  timeout?: number;
  count?: number | null;
  interface?: string | null;
  interval?: string | null;
}
export interface CredentialsAddedEvent {
  id: number;
  fields: CredentialsEntryInput;
}
export interface CredentialsChangedEvent {
  id: number;
  fields: CredentialsEntryInput;
}
export interface CredentialsQueryResultItem {
  id?: number;
  name?: string;
  provider?:
    | AzureBlobCredentialsModel
    | B2CredentialsModel
    | BoxCredentialsModel
    | DropboxCredentialsModel
    | FTPCredentialsModel
    | GoogleCloudStorageCredentialsModel
    | GoogleDriveCredentialsModel
    | GooglePhotosCredentialsModel
    | HTTPCredentialsModel
    | HubicCredentialsModel
    | MegaCredentialsModel
    | OneDriveCredentialsModel
    | PCloudCredentialsModel
    | S3CredentialsModel
    | SFTPCredentialsModel
    | StorjIxCredentialsModel
    | SwiftCredentialsModel
    | WebDavCredentialsModel
    | YandexCredentialsModel;
}
export interface CredentialsRemovedEvent {
  id: number;
}
export interface CredentialsVerifyResult {
  valid: boolean;
  error?: string | null;
  excerpt?: string | null;
}
export interface CredKRBPrincipal {
  credential_type: "KERBEROS_PRINCIPAL";
  principal: string;
}
export interface CredKRBUser {
  credential_type: "KERBEROS_USER";
  username: string;
  password: string;
}
export interface CredLDAPAnonymous {
  credential_type: "LDAP_ANONYMOUS";
}
export interface CredLDAPMTLS {
  credential_type: "LDAP_MTLS";
  client_certificate: string;
}
export interface CredLDAPPlain {
  credential_type: "LDAP_PLAIN";
  binddn: string;
  bindpw: string;
}
export interface CronJobAddedEvent {
  id: number;
  fields: CronJobEntry;
}
export interface CronJobEntry {
  enabled?: boolean;
  stderr?: boolean;
  stdout?: boolean;
  schedule?: CronJobSchedule;
  command: string;
  description?: string;
  user: string;
  id: number;
}
export interface CronJobSchedule {
  minute?: string;
  hour?: string;
  dom?: string;
  month?: string;
  dow?: string;
}
export interface CronJobChangedEvent {
  id: number;
  fields: CronJobEntry;
}
export interface CronJobCreate {
  enabled?: boolean;
  stderr?: boolean;
  stdout?: boolean;
  schedule?: CronJobSchedule;
  command: string;
  description?: string;
  user: string;
}
export interface CronJobQueryResultItem {
  enabled?: boolean;
  stderr?: boolean;
  stdout?: boolean;
  schedule?: CronJobSchedule;
  command?: string;
  description?: string;
  user?: string;
  id?: number;
}
export interface CronJobRemovedEvent {
  id: number;
}
export interface CronJobUpdate {
  enabled?: boolean;
  stderr?: boolean;
  stdout?: boolean;
  schedule?: CronJobSchedule;
  command?: string;
  description?: string;
  user?: string;
}
export interface CronModel {
  minute?: string;
  hour?: string;
  dom?: string;
  month?: string;
  dow?: string;
}
export interface CSRProfilesModel {
  "HTTPS RSA Certificate"?: RSACSRExtensions;
  "HTTPS ECC Certificate"?: ECCCSRExtensions;
}
export interface RSACSRExtensions {
  cert_extensions?: RSACSRExtensionsModel;
  key_length?: number;
  key_type?: string;
  lifetime?: number;
  digest_algorithm?: string;
}
export interface RSACSRExtensionsModel {
  BasicConstraints?: BasicConstraintsModel;
  ExtendedKeyUsage?: ExtendedKeyUsageModel;
  KeyUsage?: RSAKeyUsageModel;
}
export interface ExtendedKeyUsageModel {
  enabled?: boolean;
  extension_critical?: boolean;
  usages?: string[];
}
export interface RSAKeyUsageModel {
  enabled?: boolean;
  extension_critical?: boolean;
  digital_signature?: boolean;
  key_encipherment?: boolean;
  key_agreement?: boolean;
}
export interface ECCCSRExtensions {
  cert_extensions?: ECCCSRExtensionsModel;
  ec_curve?: string;
  key_type?: string;
  lifetime?: number;
  digest_algorithm?: string;
}
export interface ECCCSRExtensionsModel {
  BasicConstraints?: BasicConstraintsModel;
  ExtendedKeyUsage?: ExtendedKeyUsageModel;
  KeyUsage?: ECCKeyUsageModel;
}
export interface ECCKeyUsageModel {
  enabled?: boolean;
  extension_critical?: boolean;
  digital_signature?: boolean;
}
export interface DefaultOpt {
  aapl_name_mangling?: boolean;
}
export interface DeviceGetInfoDisk {
  type: "DISK";
  get_partitions?: boolean;
  serials_only?: boolean;
}
export interface DeviceGetInfoOther {
  type: DeviceGetInfoOtherTypeInput;
}
export interface DirectoryServicesEntry {
  id: number;
  service_type: ("ACTIVEDIRECTORY" | "IPA" | "LDAP") | null;
  credential: (CredKRBUser | CredKRBPrincipal | CredLDAPPlain | CredLDAPAnonymous | CredLDAPMTLS) | null;
  enable: boolean;
  enable_account_cache?: boolean;
  enable_dns_updates?: boolean;
  timeout?: number;
  kerberos_realm?: string | null;
  configuration?: (ActiveDirectoryConfig | IPAConfig | LDAPConfig) | null;
}
export interface IPAConfig {
  target_server: string;
  hostname: string;
  domain: string;
  basedn: string;
  smb_domain?: IPA_SMBDomain | null;
  validate_certificates?: boolean;
}
export interface IPA_SMBDomain {
  name?: string | null;
  range_low?: number;
  range_high?: number;
  idmap_backend: "SSS";
  domain_name?: string | null;
  domain_sid?: string | null;
}
export interface LDAPConfig {
  server_urls: string[];
  basedn: string;
  starttls?: boolean;
  validate_certificates?: boolean;
  schema?: Schema;
  search_bases?: LDAPSearchBases;
  attribute_maps?: LDAPAttributeMaps;
  auxiliary_parameters?: string | null;
}
export interface LDAPSearchBases {
  base_user?: string | null;
  base_group?: string | null;
  base_netgroup?: string | null;
}
export interface LDAPAttributeMaps {
  passwd?: LDAPMapPasswd;
  shadow?: LDAPMapShadow;
  group?: LDAPMapGroup;
  netgroup?: LDAPMapNetgroup;
}
export interface LDAPMapPasswd {
  user_object_class?: string | null;
  user_name?: string | null;
  user_uid?: string | null;
  user_gid?: string | null;
  user_gecos?: string | null;
  user_home_directory?: string | null;
  user_shell?: string | null;
}
export interface LDAPMapShadow {
  shadow_last_change?: string | null;
  shadow_min?: string | null;
  shadow_max?: string | null;
  shadow_warning?: string | null;
  shadow_inactive?: string | null;
  shadow_expire?: string | null;
}
export interface LDAPMapGroup {
  group_object_class?: string | null;
  group_gid?: string | null;
  group_member?: string | null;
}
export interface LDAPMapNetgroup {
  netgroup_object_class?: string | null;
  netgroup_member?: string | null;
  netgroup_triple?: string | null;
}
export interface DirectoryServicesLeaveArgs {
  credential: CredKRBUser;
}
export interface DirectoryServicesStatus {
  type: ("ACTIVEDIRECTORY" | "IPA" | "LDAP") | null;
  status?: ("DISABLED" | "FAULTED" | "LEAVING" | "JOINING" | "HEALTHY") | null;
  status_msg?: string | null;
}
export interface DirectoryServicesStatusChangedEvent {
  fields: DirectoryServicesStatus;
}
export interface DirectoryServicesStatusResult {
  type: ("ACTIVEDIRECTORY" | "IPA" | "LDAP") | null;
  status?: ("DISABLED" | "FAULTED" | "LEAVING" | "JOINING" | "HEALTHY") | null;
  status_msg?: string | null;
}
export interface DirectoryServicesUpdateArgs {
  service_type?: ("ACTIVEDIRECTORY" | "IPA" | "LDAP") | null;
  credential?: (CredKRBUser | CredKRBPrincipal | CredLDAPPlain | CredLDAPAnonymous | CredLDAPMTLS) | null;
  enable?: boolean;
  enable_account_cache?: boolean;
  enable_dns_updates?: boolean;
  timeout?: number;
  kerberos_realm?: string | null;
  configuration?: (ActiveDirectoryConfigInput | IPAConfigInput | LDAPConfigInput) | null;
  force?: boolean;
}
export interface IPAConfigInput {
  service_type: "IPA";
  target_server: string;
  hostname: string;
  domain: string;
  basedn: string;
  smb_domain?: IPA_SMBDomain | null;
  validate_certificates?: boolean;
}
export interface LDAPConfigInput {
  service_type: "LDAP";
  server_urls: string[];
  basedn: string;
  starttls?: boolean;
  validate_certificates?: boolean;
  schema?: Schema;
  search_bases?: LDAPSearchBases;
  attribute_maps?: LDAPAttributeMaps;
  auxiliary_parameters?: string | null;
}
export interface DISABLED_ACLResult {
  path: string;
  user: string | null;
  group: string | null;
  uid: number | null;
  gid: number | null;
  acltype: "DISABLED";
  acl: null;
  trivial: true;
}
export interface DiskDetails {
  join_partitions?: boolean;
  type?: DiskDetailsTypeInput;
}
export interface DiskEntry {
  identifier: string;
  name: string;
  subsystem: string;
  number: number;
  serial: string;
  lunid: string | null;
  size: number | null;
  description: string;
  transfermode: string;
  hddstandby: Hddstandby;
  advpowermgmt: Advpowermgmt;
  expiretime: {$date: number} | null;
  model: string | null;
  rotationrate: number | null;
  type: string | null;
  zfs_guid: string | null;
  bus: string;
  devname: string;
  enclosure: DiskEntryEnclosure | null;
  pool: string | null;
  passwd?: string;
  kmip_uid?: string | null;
}
export interface DiskEntryEnclosure {
  number: number;
  slot: number;
}
export interface DiskEntryInput {
  identifier: string;
  name: string;
  subsystem: string;
  number: number;
  serial: string;
  lunid: string | null;
  size: number | null;
  description: string;
  transfermode: string;
  hddstandby: Hddstandby;
  advpowermgmt: Advpowermgmt;
  expiretime: {$date: number} | null;
  model: string | null;
  rotationrate: number | null;
  type: string | null;
  zfs_guid: string | null;
  bus: string;
  devname: string;
  enclosure: DiskEntryEnclosure | null;
  pool: string | null;
  passwd?: string;
  kmip_uid?: string | null;
  sed: boolean | null;
  sed_status?: string | null;
}
export interface DiskQueryAddedEvent {
  id: string;
  fields: DiskEntryInput;
}
export interface DiskQueryChangedEvent {
  id: string;
  fields: DiskEntryInput;
}
export interface DiskQueryRemovedEvent {
  id: string;
}
export interface DiskQueryResultItem {
  identifier?: string;
  name?: string;
  subsystem?: string;
  number?: number;
  serial?: string;
  lunid?: string | null;
  size?: number | null;
  description?: string;
  transfermode?: string;
  hddstandby?: Hddstandby;
  advpowermgmt?: Advpowermgmt;
  expiretime?: {$date: number} | null;
  model?: string | null;
  rotationrate?: number | null;
  type?: string | null;
  zfs_guid?: string | null;
  bus?: string;
  devname?: string;
  enclosure?: DiskEntryEnclosure | null;
  pool?: string | null;
  passwd?: string;
  kmip_uid?: string | null;
}
export interface DiskTemperatureAggEntry {
  min: number | null;
  max: number | null;
  avg: number | null;
}
export interface DiskUpdate {
  number?: number;
  lunid?: string | null;
  description?: string;
  hddstandby?: Hddstandby;
  advpowermgmt?: Advpowermgmt;
  bus?: string;
  enclosure?: DiskEntryEnclosure | null;
  pool?: string | null;
  passwd?: string;
}
export interface DisplayDevice {
  id: number;
  attributes: GetDisplayDevice;
  vm: number;
  order: number;
}
export interface GetDisplayDevice {
  dtype: "DISPLAY";
  resolution?: Resolution;
  port?: number | null;
  web_port?: number | null;
  bind?: string;
  wait?: boolean;
  password?: string | null;
  web?: boolean;
  type?: GetDisplayDeviceType;
  password_configured: boolean;
}
export interface DisplayWebURIOptions {
  protocol?: Protocol;
}
export interface DNSAuthenticatorAddedEvent {
  id: number;
  fields: DNSAuthenticatorEntry;
}
export interface DNSAuthenticatorEntry {
  id: number;
  attributes: CloudFlareSchema | DigitalOceanSchema | OVHSchema | Route53Schema | ShellSchema;
  name: string;
}
export interface DNSAuthenticatorChangedEvent {
  id: number;
  fields: DNSAuthenticatorEntry;
}
export interface DNSAuthenticatorCreateArgs {
  attributes: CloudFlareSchema | DigitalOceanSchema | OVHSchema | Route53Schema | ShellSchema;
  name: string;
}
export interface DNSAuthenticatorQueryResultItem {
  id?: number;
  attributes?: CloudFlareSchema | DigitalOceanSchema | OVHSchema | Route53Schema | ShellSchema;
  name?: string;
}
export interface DNSAuthenticatorRemovedEvent {
  id: number;
}
export interface DNSQueryItem {
  nameserver: "" | string;
}
export interface DNSQueryItemQueryResultItem {
  nameserver?: "" | string;
}
export interface DockerEntry {
  id: number;
  enable_image_updates: boolean;
  dataset: string | null;
  pool: string | null;
  nvidia: boolean;
  address_pools: {
    [k: string]: unknown;
  }[];
  cidr_v6: string;
  secure_registry_mirrors: string[];
  insecure_registry_mirrors: string[];
}
export interface DockerEventsAddedEvent {
  id: string;
  fields: {
    [k: string]: unknown;
  };
}
export interface DockerNetworkAddedEvent {
  id: string | null;
  fields: DockerNetworkEntry;
}
export interface DockerNetworkEntry {
  ipam: {
    [k: string]: unknown;
  } | null;
  labels: {
    [k: string]: unknown;
  } | null;
  created: string | null;
  driver: string | null;
  id: string | null;
  name: string | null;
  scope: string | null;
  short_id: string | null;
}
export interface DockerNetworkChangedEvent {
  id: string | null;
  fields: DockerNetworkEntry;
}
export interface DockerNetworkQueryResultItem {
  ipam?: {
    [k: string]: unknown;
  } | null;
  labels?: {
    [k: string]: unknown;
  } | null;
  created?: string | null;
  driver?: string | null;
  id?: string | null;
  name?: string | null;
  scope?: string | null;
  short_id?: string | null;
}
export interface DockerNetworkRemovedEvent {
  id: string | null;
}
export interface DockerStateChangedEvent {
  fields: DockerStatusInfo;
}
export interface DockerStatusInfo {
  description: string;
  status: DockerStatusInfoStatusInput;
}
export interface DockerUpdateArgs {
  enable_image_updates?: boolean;
  pool?: string | null;
  nvidia?: boolean;
  address_pools?: AddressPool[];
  cidr_v6?: string;
  secure_registry_mirrors?: string[];
  insecure_registry_mirrors?: string[];
  migrate_applications?: boolean;
}
export interface Enclosure2SetSlotStatusArgs {
  enclosure_id: string;
  slot: number;
  status: Enclosure2SetSlotStatusStatusInput;
}
export interface ExternalOpt {
  remote_path: string[];
}
export interface ExternalOptInput {
  purpose: "EXTERNAL_SHARE";
  remote_path: string[];
}
export interface FailoverDisabledReasonsChangedEvent {
  fields: FailoverDisabledReasonsChangedEventFields;
}
export interface FailoverDisabledReasonsChangedEventFields {
  disabled_reasons: string[];
}
export interface FailoverEntry {
  id: number;
  disabled: boolean;
  master: boolean;
  timeout: number;
}
export interface FailoverRebootInfo {
  this_node: RebootInfo;
  other_node: RebootInfo | null;
}
export interface RebootInfo {
  boot_id: string;
  reboot_required_reasons: RebootRequiredReason[];
}
export interface RebootRequiredReason {
  code: string;
  reason: string;
}
export interface FailoverRebootInfoChangedEvent {
  id: null;
  fields: FailoverRebootInfo;
}
export interface FailoverRebootInfoResult {
  this_node: RebootInfo;
  other_node: RebootInfo | null;
}
export interface FailoverRebootOtherNodeOptions {
  reason?: string;
  graceful?: boolean;
}
export interface FailoverStatusChangedEvent {
  fields: FailoverStatusChangedEventFields;
}
export interface FailoverStatusChangedEventFields {
  status: string;
}
export interface FailoverSyncToPeer {
  reboot?: boolean;
}
export interface FailoverUpdate {
  disabled?: boolean;
  master?: boolean;
  timeout?: number;
}
export interface FailoverUpgrade {
  train?: string | null;
  version?: string | null;
  resume?: boolean;
  resume_manual?: boolean;
}
export interface FCHostAddedEvent {
  id: number;
  fields: FCHostEntry;
}
export interface FCHostEntry {
  id: number;
  alias: string;
  wwpn?: string | null;
  wwpn_b?: string | null;
  npiv?: number;
}
export interface FCHostChangedEvent {
  id: number;
  fields: FCHostEntry;
}
export interface FCHostCreate {
  alias: string;
  wwpn?: string | null;
  wwpn_b?: string | null;
  npiv?: number;
}
export interface FCHostQueryResultItem {
  id?: number;
  alias?: string;
  wwpn?: string | null;
  wwpn_b?: string | null;
  npiv?: number;
}
export interface FCHostRemovedEvent {
  id: number;
}
export interface FCHostUpdate {
  alias?: string;
  wwpn?: string | null;
  wwpn_b?: string | null;
  npiv?: number;
}
export interface FCPortAddedEvent {
  id: number;
  fields: FCPortEntry;
}
export interface FCPortEntry {
  id: number;
  port: string;
  wwpn: string | null;
  wwpn_b: string | null;
  target: {
    [k: string]: unknown;
  } | null;
}
export interface FCPortChangedEvent {
  id: number;
  fields: FCPortEntry;
}
export interface FCPortChoiceEntry {
  wwpn: string | null;
  wwpn_b: string | null;
}
export interface FCPortCreate {
  port: string;
  target_id: number;
}
export interface FCPortQueryResultItem {
  id?: number;
  port?: string;
  wwpn?: string | null;
  wwpn_b?: string | null;
  target?: {
    [k: string]: unknown;
  } | null;
}
export interface FCPortRemovedEvent {
  id: number;
}
export interface FCPortUpdate {
  port?: string;
  target_id?: number;
}
export interface FCPStorageOpt {
  purpose: "FCP_SHARE";
  aapl_name_mangling?: true;
  hostsallow?: string[];
  hostsdeny?: string[];
}
export interface FileFollowTailEventSourceArgs {
  path: string;
  tail_lines?: number;
}
export interface FilesystemChownArgs {
  path: string;
  uid?: number | null;
  user?: string | null;
  gid?: number | null;
  group?: string | null;
  options?: FilesystemChownOptions;
}
export interface FilesystemChownOptions {
  recursive?: boolean;
  traverse?: boolean;
}
export interface FilesystemDirEntry {
  name: string;
  path: string;
  realpath: string;
  type: FilesystemDirEntryType;
  size: number;
  allocation_size: number;
  mode: number;
  mount_id: number;
  acl: boolean;
  uid: number;
  gid: number;
  is_mountpoint: boolean;
  is_ctldir: boolean;
  attributes: (
    "COMPRESSED" | "APPEND" | "NODUMP" | "ENCRYPTED" | "IMMUTABLE" | "AUTOMOUNT" | "MOUNT_ROOT" | "VERIFY" | "DAX"
  )[];
  xattrs: string[];
  zfs_attrs:
    | (
        | "READONLY"
        | "HIDDEN"
        | "SYSTEM"
        | "ARCHIVE"
        | "IMMUTABLE"
        | "NOUNLINK"
        | "APPENDONLY"
        | "NODUMP"
        | "OPAQUE"
        | "AV_QUARANTINED"
        | "AV_MODIFIED"
        | "REPARSE"
        | "OFFLINE"
        | "SPARSE"
      )[]
    | null;
}
export interface FilesystemDirQueryResultItem {
  name?: string;
  path?: string;
  realpath?: string;
  type?: FilesystemDirEntryType;
  size?: number;
  allocation_size?: number;
  mode?: number;
  mount_id?: number;
  acl?: boolean;
  uid?: number;
  gid?: number;
  is_mountpoint?: boolean;
  is_ctldir?: boolean;
  attributes?: (
    "COMPRESSED" | "APPEND" | "NODUMP" | "ENCRYPTED" | "IMMUTABLE" | "AUTOMOUNT" | "MOUNT_ROOT" | "VERIFY" | "DAX"
  )[];
  xattrs?: string[];
  zfs_attrs?:
    | (
        | "READONLY"
        | "HIDDEN"
        | "SYSTEM"
        | "ARCHIVE"
        | "IMMUTABLE"
        | "NOUNLINK"
        | "APPENDONLY"
        | "NODUMP"
        | "OPAQUE"
        | "AV_QUARANTINED"
        | "AV_MODIFIED"
        | "REPARSE"
        | "OFFLINE"
        | "SPARSE"
      )[]
    | null;
}
export interface FilesystemFileFollowTailEventSourceEvent {
  data: string;
}
export interface FilesystemFileFollowTailEventSourceEvent2 {
  fields: FilesystemFileFollowTailEventSourceEvent;
}
export interface FilesystemMkdirArgs {
  path: string;
  options?: FilesystemMkdirOptions;
}
export interface FilesystemMkdirOptions {
  mode?: string;
  raise_chmod_error?: boolean;
}
export interface FilesystemPutOptions {
  append?: boolean;
  mode?: number | null;
}
export interface FilesystemSetaclArgs {
  path: string;
  dacl: NFS4ACEInput[] | POSIXACE[];
  options?: FilesystemSetAclOptions;
  nfs41_flags?: NFS4ACL_Flags;
  uid?: number | null;
  user?: string | null;
  gid?: number | null;
  group?: string | null;
  acltype?: ("NFS4" | "POSIX1E") | null;
}
export interface FilesystemSetAclOptions {
  stripacl?: boolean;
  recursive?: boolean;
  traverse?: boolean;
  canonicalize?: boolean;
  validate_effective_acl?: boolean;
}
export interface NFS4ACL_Flags {
  autoinherit?: boolean;
  protected?: boolean;
  defaulted?: boolean;
}
export interface FilesystemSetpermArgs {
  path: string;
  uid?: number | null;
  user?: string | null;
  gid?: number | null;
  group?: string | null;
  mode?: string | null;
  options?: FilesystemSetpermOptions;
}
export interface FilesystemSetpermOptions {
  recursive?: boolean;
  traverse?: boolean;
  stripacl?: boolean;
}
export interface FilesystemSetZfsAttributesArgs {
  path: string;
  zfs_file_attributes: ZFSFileAttrsData;
}
export interface ZFSFileAttrsData {
  readonly?: boolean | null;
  hidden?: boolean | null;
  system?: boolean | null;
  archive?: boolean | null;
  immutable?: boolean | null;
  nounlink?: boolean | null;
  appendonly?: boolean | null;
  offline?: boolean | null;
  sparse?: boolean | null;
}
export interface FilesystemStatData {
  realpath: string;
  type: FilesystemDirEntryType;
  size: number;
  allocation_size: number;
  mode: number;
  mount_id: number;
  uid: number;
  gid: number;
  atime: number;
  mtime: number;
  ctime: number;
  btime: number;
  dev: number;
  inode: number;
  nlink: number;
  acl: boolean;
  is_mountpoint: boolean;
  is_ctldir: boolean;
  attributes: (
    "COMPRESSED" | "APPEND" | "NODUMP" | "ENCRYPTED" | "IMMUTABLE" | "AUTOMOUNT" | "MOUNT_ROOT" | "VERIFY" | "DAX"
  )[];
  user: string | null;
  group: string | null;
}
export interface FilesystemStatfsData {
  flags: unknown[];
  fsid: string;
  fstype: unknown;
  source: string;
  dest: string;
  blocksize: number;
  total_blocks: number;
  free_blocks: number;
  avail_blocks: number;
  total_blocks_str: string;
  free_blocks_str: string;
  avail_blocks_str: string;
  files: number;
  free_files: number;
  name_max: number;
  total_bytes: number;
  free_bytes: number;
  avail_bytes: number;
  total_bytes_str: string;
  free_bytes_str: string;
  avail_bytes_str: string;
}
export interface FTPEntry {
  id: number;
  port: number;
  clients: number;
  ipconnections: number;
  loginattempt: number;
  timeout: number;
  timeout_notransfer: number;
  onlyanonymous: boolean;
  anonpath: string | null;
  onlylocal: boolean;
  banner: string;
  filemask: string;
  dirmask: string;
  fxp: boolean;
  resume: boolean;
  defaultroot: boolean;
  ident: boolean;
  reversedns: boolean;
  masqaddress: string;
  passiveportsmin: number;
  passiveportsmax: number;
  localuserbw: number;
  localuserdlbw: number;
  anonuserbw: number;
  anonuserdlbw: number;
  tls: boolean;
  tls_policy:
    "" | "on" | "off" | "data" | "!data" | "auth" | "ctrl" | "ctrl+data" | "ctrl+!data" | "auth+data" | "auth+!data";
  tls_opt_allow_client_renegotiations: boolean;
  tls_opt_allow_dot_login: boolean;
  tls_opt_allow_per_user: boolean;
  tls_opt_common_name_required: boolean;
  tls_opt_enable_diags: boolean;
  tls_opt_export_cert_data: boolean;
  tls_opt_no_empty_fragments: boolean;
  tls_opt_no_session_reuse_required: boolean;
  tls_opt_stdenvvars: boolean;
  tls_opt_dns_name_required: boolean;
  tls_opt_ip_address_required: boolean;
  ssltls_certificate: number | null;
  options: string;
}
export interface FTPUpdateArgs {
  port?: number;
  clients?: number;
  ipconnections?: number;
  loginattempt?: number;
  timeout?: number;
  timeout_notransfer?: number;
  onlyanonymous?: boolean;
  anonpath?: string | null;
  onlylocal?: boolean;
  banner?: string;
  filemask?: string;
  dirmask?: string;
  fxp?: boolean;
  resume?: boolean;
  defaultroot?: boolean;
  ident?: boolean;
  reversedns?: boolean;
  masqaddress?: string;
  passiveportsmin?: number;
  passiveportsmax?: number;
  localuserbw?: number;
  localuserdlbw?: number;
  anonuserbw?: number;
  anonuserdlbw?: number;
  tls?: boolean;
  tls_policy?:
    "" | "on" | "off" | "data" | "!data" | "auth" | "ctrl" | "ctrl+data" | "ctrl+!data" | "auth+data" | "auth+!data";
  tls_opt_allow_client_renegotiations?: boolean;
  tls_opt_allow_dot_login?: boolean;
  tls_opt_allow_per_user?: boolean;
  tls_opt_common_name_required?: boolean;
  tls_opt_enable_diags?: boolean;
  tls_opt_export_cert_data?: boolean;
  tls_opt_no_empty_fragments?: boolean;
  tls_opt_no_session_reuse_required?: boolean;
  tls_opt_stdenvvars?: boolean;
  tls_opt_dns_name_required?: boolean;
  tls_opt_ip_address_required?: boolean;
  ssltls_certificate?: number | null;
  options?: string;
}
export interface GPU {
  vendor: string | null;
  description: string | null;
  error: string | null;
  vendor_specific_config: {
    [k: string]: unknown;
  };
  gpu_details: {
    [k: string]: unknown;
  };
  pci_slot: string | null;
}
export interface GPUInfo {
  addr: GPUInfoAddr;
  description: string;
  devices: GPUInfoDevice[];
  vendor: string | null;
  available_to_host: boolean;
  uses_system_critical_devices: boolean;
  critical_reason: string | null;
  [k: string]: unknown;
}
export interface GPUInfoAddr {
  pci_slot: string;
  domain: string;
  bus: string;
  slot: string;
}
export interface GPUInfoDevice {
  pci_id: string;
  pci_slot: string;
  vm_pci_slot: string;
}
export interface GraphIdentifier {
  name: Name;
  identifier?: string | null;
}
export interface GraphiteExporter {
  exporter_type: "GRAPHITE";
  destination_ip: string;
  destination_port: number;
  prefix?: string;
  namespace: string;
  update_every?: number;
  buffer_on_failures?: number;
  send_names_instead_of_ids?: boolean;
  matching_charts?: string;
}
export interface GroupAddedEvent {
  id: number;
  fields: GroupEntry;
}
export interface GroupEntry {
  id: number;
  gid: number;
  name: string;
  builtin: boolean;
  sudo_commands?: string[];
  sudo_commands_nopasswd?: string[];
  smb?: boolean;
  userns_idmap?: "DIRECT" | number | null;
  group: string;
  local: boolean;
  sid: string | null;
  roles: string[];
  users?: number[];
  immutable: boolean;
}
export interface GroupChangedEvent {
  id: number;
  fields: GroupEntry;
}
export interface GroupCreate {
  gid?: number | null;
  name: string;
  sudo_commands?: string[];
  sudo_commands_nopasswd?: string[];
  smb?: boolean;
  userns_idmap?: "DIRECT" | number | null;
  users?: number[];
}
export interface GroupDeleteOptions {
  delete_users?: boolean;
}
export interface GroupGetGroupObjArgs {
  groupname?: string | null;
  gid?: number | null;
  sid_info?: boolean;
}
export interface GroupGetGroupObjResult {
  gr_name: string;
  gr_gid: number;
  gr_mem: string[];
  sid?: string | null;
  source: AuthMeSource;
  local: boolean;
}
export interface GroupQueryResultItem {
  id?: number;
  gid?: number;
  name?: string;
  builtin?: boolean;
  sudo_commands?: string[];
  sudo_commands_nopasswd?: string[];
  smb?: boolean;
  userns_idmap?: "DIRECT" | number | null;
  group?: string;
  local?: boolean;
  sid?: string | null;
  roles?: string[];
  users?: number[];
  immutable?: boolean;
}
export interface GroupRemovedEvent {
  id: number;
}
export interface GroupUpdate {
  name?: string;
  sudo_commands?: string[];
  sudo_commands_nopasswd?: string[];
  smb?: boolean;
  userns_idmap?: "DIRECT" | number | null;
  users?: number[];
}
export interface InitShutdownScriptAddedEvent {
  id: number;
  fields: InitShutdownScriptEntryInput;
}
export interface InitShutdownScriptEntryInput {
  type: InitShutdownScriptCreateTypeInput;
  command?: string | null;
  script?: string | null;
  when: When;
  enabled?: boolean;
  timeout?: number;
  comment?: string;
  id: number;
}
export interface InitShutdownScriptChangedEvent {
  id: number;
  fields: InitShutdownScriptEntryInput;
}
export interface InitShutdownScriptCreate {
  type: InitShutdownScriptCreateTypeInput;
  command?: string | null;
  script?: string | null;
  when: When;
  enabled?: boolean;
  timeout?: number;
  comment?: string;
}
export interface InitShutdownScriptEntry {
  type: InitShutdownScriptCreateType;
  command?: string | null;
  script?: string | null;
  when: When;
  enabled?: boolean;
  timeout?: number;
  comment?: string;
  id: number;
}
export interface InitShutdownScriptQueryResultItem {
  type?: InitShutdownScriptCreateType;
  command?: string | null;
  script?: string | null;
  when?: When;
  enabled?: boolean;
  timeout?: number;
  comment?: string;
  id?: number;
}
export interface InitShutdownScriptRemovedEvent {
  id: number;
}
export interface InitShutdownScriptUpdate {
  type?: InitShutdownScriptCreateTypeInput;
  command?: string | null;
  script?: string | null;
  when?: When;
  enabled?: boolean;
  timeout?: number;
  comment?: string;
}
export interface InterfaceAddedEvent {
  id: string;
  fields: InterfaceEntryInput;
}
export interface InterfaceEntryInput {
  id: string;
  name: string;
  fake: boolean;
  type: string;
  state: InterfaceEntryStateInput;
  aliases: InterfaceEntryAlias[];
  ipv4_dhcp: boolean;
  ipv6_auto: boolean;
  description: string;
  mtu: number | null;
  fec_mode?: "AUTO" | "OFF" | "RS" | "BASER" | "LLRS";
  vlan_parent_interface?: string | null;
  vlan_tag?: number | null;
  vlan_pcp?: number | null;
  lag_protocol?: string;
  lag_ports?: string[];
  bridge_members?: string[];
  enable_learning?: boolean;
  failover_critical?: boolean;
  failover_group?: number | null;
  failover_vhid?: number | null;
  failover_aliases?: InterfaceEntryAlias[];
  failover_virtual_aliases?: InterfaceEntryAlias[];
  [k: string]: unknown;
}
export interface InterfaceEntryStateInput {
  name: string;
  orig_name: string;
  description: string;
  mtu: number;
  cloned: boolean;
  flags: string[];
  nd6_flags: unknown[];
  capabilities: unknown[];
  link_state: string;
  media_type: string;
  media_subtype: string;
  active_media_type: string;
  active_media_subtype: string;
  supported_media: unknown[];
  media_options: unknown[] | null;
  link_address: string;
  permanent_link_address: string | null;
  hardware_link_address: string;
  rx_queues?: number;
  tx_queues?: number;
  aliases: InterfaceEntryStateAlias[];
  vrrp_config?: unknown[] | null;
  protocol?: string | null;
  ports?: InterfaceEntryStatePort[];
  xmit_hash_policy?: string | null;
  lacpdu_rate?: string | null;
  parent?: string | null;
  tag?: number | null;
  pcp?: number | null;
  fec_mode?: ("AUTO" | "OFF" | "RS" | "BASER" | "LLRS") | null;
}
export interface InterfaceEntryStateAlias {
  type: string;
  address: string;
  netmask?: string | number;
  broadcast?: string;
}
export interface InterfaceEntryStatePort {
  name: string;
  flags: string[];
}
export interface InterfaceEntryAlias {
  type: string;
  address: string;
  netmask: string | number;
}
export interface InterfaceChangedEvent {
  id: string;
  fields: InterfaceEntryInput;
}
export interface InterfaceChoicesOptions {
  bridge_members?: boolean;
  lag_ports?: boolean;
  vlan_parent?: boolean;
  exclude?: unknown[];
  exclude_types?: ("BRIDGE" | "LINK_AGGREGATION" | "PHYSICAL" | "UNKNOWN" | "VLAN")[];
  include?: string[];
}
export interface InterfaceCommitOptions {
  rollback?: boolean;
  checkin_timeout?: number;
}
export interface InterfaceCreate {
  name?: string;
  description?: string;
  type: InterfaceCreateTypeInput;
  ipv4_dhcp?: boolean;
  ipv6_auto?: boolean;
  aliases?: InterfaceCreateAlias2[];
  failover_critical?: boolean;
  failover_group?: number | null;
  failover_vhid?: number | null;
  failover_aliases?: InterfaceCreateFailoverAlias2[];
  failover_virtual_aliases?: InterfaceCreateFailoverAlias2[];
  bridge_members?: unknown[];
  enable_learning?: boolean;
  stp?: boolean;
  lag_protocol?: "LACP" | "FAILOVER" | "LOADBALANCE" | "ROUNDROBIN" | "NONE";
  xmit_hash_policy?: "LAYER2" | "LAYER2+3" | "LAYER3+4" | null;
  lacpdu_rate?: "SLOW" | "FAST" | null;
  lag_ports?: string[];
  vlan_parent_interface?: string;
  vlan_tag?: number;
  vlan_pcp?: number | null;
  mtu?: number | null;
}
export interface InterfaceCreateAlias2 {
  type?: "INET" | "INET6";
  address: "" | string;
  netmask: number;
}
export interface InterfaceCreateFailoverAlias2 {
  type?: "INET" | "INET6";
  address: "" | string;
}
export interface InterfaceCreateAlias {
  type?: InterfaceCreateAliasTypeInput;
  address: "" | string;
  netmask: number;
}
export interface InterfaceCreateFailoverAlias {
  type?: InterfaceCreateAliasTypeInput;
  address: "" | string;
}
export interface InterfaceEntry {
  id: string;
  name: string;
  fake: boolean;
  type: string;
  state: InterfaceEntryState;
  aliases: InterfaceEntryAlias[];
  ipv4_dhcp: boolean;
  ipv6_auto: boolean;
  description: string;
  mtu: number | null;
  vlan_parent_interface?: string | null;
  vlan_tag?: number | null;
  vlan_pcp?: number | null;
  lag_protocol?: string;
  lag_ports?: string[];
  bridge_members?: string[];
  enable_learning?: boolean;
  [k: string]: unknown;
}
export interface InterfaceEntryState {
  name: string;
  orig_name: string;
  description: string;
  mtu: number;
  cloned: boolean;
  flags: string[];
  nd6_flags: unknown[];
  capabilities: unknown[];
  link_state: string;
  media_type: string;
  media_subtype: string;
  active_media_type: string;
  active_media_subtype: string;
  supported_media: unknown[];
  media_options: unknown[] | null;
  link_address: string;
  permanent_link_address: string | null;
  hardware_link_address: string;
  rx_queues?: number;
  tx_queues?: number;
  aliases: InterfaceEntryStateAlias[];
  vrrp_config?: unknown[] | null;
  protocol?: string | null;
  ports?: InterfaceEntryStatePort[];
  xmit_hash_policy?: string | null;
  lacpdu_rate?: string | null;
  parent?: string | null;
  tag?: number | null;
  pcp?: number | null;
}
export interface InterfaceIPInUseItem {
  type: string;
  address: "" | string;
  netmask: number;
  broadcast?: string;
}
export interface InterfaceIPInUseOptions {
  ipv4?: boolean;
  ipv6?: boolean;
  ipv6_link_local?: boolean;
  loopback?: boolean;
  any?: boolean;
  static?: boolean;
  interfaces?: string[];
}
export interface InterfaceLacpduRateChoicesResult {
  SLOW: "SLOW";
  FAST: "FAST";
}
export interface InterfaceQueryResultItem {
  id?: string;
  name?: string;
  fake?: boolean;
  type?: string;
  state?: InterfaceEntryState;
  aliases?: InterfaceEntryAlias[];
  ipv4_dhcp?: boolean;
  ipv6_auto?: boolean;
  description?: string;
  mtu?: number | null;
  vlan_parent_interface?: string | null;
  vlan_tag?: number | null;
  vlan_pcp?: number | null;
  lag_protocol?: string;
  lag_ports?: string[];
  bridge_members?: string[];
  enable_learning?: boolean;
  [k: string]: unknown;
}
export interface InterfaceRemovedEvent {
  id: string;
}
export interface InterfaceSaveNetworkConfigArgs {
  ipv4gateway: string;
  nameserver1?: "" | string;
  nameserver2?: "" | string;
  nameserver3?: "" | string;
}
export interface InterfaceServicesRestartedOnSyncItem {
  type: string;
  service: string;
  ips: string[];
}
export interface InterfaceUpdate {
  name?: string;
  description?: string;
  ipv4_dhcp?: boolean;
  ipv6_auto?: boolean;
  aliases?: InterfaceCreateAlias[];
  failover_critical?: boolean;
  failover_group?: number | null;
  failover_vhid?: number | null;
  failover_aliases?: InterfaceCreateFailoverAlias[];
  failover_virtual_aliases?: InterfaceCreateFailoverAlias[];
  bridge_members?: unknown[];
  enable_learning?: boolean;
  stp?: boolean;
  lag_protocol?: "LACP" | "FAILOVER" | "LOADBALANCE" | "ROUNDROBIN" | "NONE";
  xmit_hash_policy?: "LAYER2" | "LAYER2+3" | "LAYER3+4" | null;
  lacpdu_rate?: "SLOW" | "FAST" | null;
  lag_ports?: string[];
  vlan_parent_interface?: string;
  vlan_tag?: number;
  vlan_pcp?: number | null;
  mtu?: number | null;
}
export interface InterfaceXmitHashPolicyChoicesResult {
  LAYER2: "LAYER2";
  "LAYER2+3": "LAYER2+3";
  "LAYER3+4": "LAYER3+4";
}
export interface IPMIChassisInfo {
  system_power: string;
  power_overload: string;
  interlock: string;
  power_fault: string;
  power_control_fault: string;
  power_restore_policy: string;
  last_power_event: string;
  chassis_intrusion: string;
  front_panel_lockout: string;
  drive_fault: string;
  "cooling/fan_fault": string;
  chassis_identify_state: string;
}
export interface IPMILanEntry {
  channel?: number;
  id?: number;
  ip_address_source?: string;
  ip_address?: string;
  mac_address?: string;
  subnet_mask?: string;
  default_gateway_ip_address?: string;
  default_gateway_mac_address?: string;
  backup_gateway_ip_address?: string;
  backup_gateway_mac_address?: string;
  vlan_id?: number | null;
  vlan_id_enable?: boolean;
  vlan_priority?: number;
}
export interface IPMILanQuery {
  "query-filters"?: unknown[];
  "query-options"?: QueryOptionsModel;
  "ipmi-options"?: IPMILanQueryOptions;
}
export interface IPMILanQueryOptions {
  "query-remote"?: boolean;
}
export interface IPMILanQueryResultItem {
  channel?: number;
  id?: number;
  ip_address_source?: string;
  ip_address?: string;
  mac_address?: string;
  subnet_mask?: string;
  default_gateway_ip_address?: string;
  default_gateway_mac_address?: string;
  backup_gateway_ip_address?: string;
  backup_gateway_mac_address?: string;
  vlan_id?: number | null;
  vlan_id_enable?: boolean;
  vlan_priority?: number;
}
export interface IPMILanUpdateOptionsDHCP {
  dhcp: true;
  password?: string | null;
  vlan?: number | null;
  apply_remote?: boolean;
}
export interface IPMILanUpdateOptionsStatic {
  dhcp: false;
  password?: string | null;
  vlan?: number | null;
  apply_remote?: boolean;
  ipaddress: string;
  netmask: string;
  gateway: string;
}
export interface IpmiSelElistEntry {
  id: string;
  date: string;
  time: string;
  name: string;
  type: string;
  event_direction: string;
  event: string;
}
export interface IpmiSelElistQueryResultItem {
  id?: string;
  date?: string;
  time?: string;
  name?: string;
  type?: string;
  event_direction?: string;
  event?: string;
}
export interface IPMISELInfo {
  sel_version: string;
  number_of_log_entries: string;
  free_space_remaining: string;
  recent_erase_timestamp: string;
  get_sel_allocation_information_command: string;
  reserve_sel_command: string;
  partial_add_sel_entry_command: string;
  delete_sel_command: string;
  events_dropped_due_to_lack_of_space: string;
  number_of_possible_allocation_units: string;
  allocation_unit_size: string;
  number_of_free_allocation_units: string;
  largest_free_block: string;
  maximum_record_size: string;
}
export interface IscsiAuthCreate {
  tag: number;
  user: string;
  secret: string;
  peeruser?: string;
  peersecret?: string;
  discovery_auth?: "NONE" | "CHAP" | "CHAP_MUTUAL";
}
export interface IscsiAuthUpdate {
  tag?: number;
  user?: string;
  secret?: string;
  peeruser?: string;
  peersecret?: string;
  discovery_auth?: "NONE" | "CHAP" | "CHAP_MUTUAL";
}
export interface IscsiExtentCreate {
  name: string;
  type?: IscsiExtentCreateTypeInput;
  disk?: string | null;
  serial?: string | null;
  path?: string | null;
  filesize?: string | number;
  blocksize?: Blocksize;
  pblocksize?: boolean;
  avail_threshold?: number | null;
  comment?: string;
  insecure_tpc?: boolean;
  xen?: boolean;
  rpm?: Rpm;
  ro?: boolean;
  enabled?: boolean;
  product_id?: string | null;
}
export interface IscsiExtentUpdate {
  name?: string;
  type?: IscsiExtentCreateTypeInput;
  disk?: string | null;
  serial?: string | null;
  path?: string | null;
  filesize?: string | number;
  blocksize?: Blocksize;
  pblocksize?: boolean;
  avail_threshold?: number | null;
  comment?: string;
  insecure_tpc?: boolean;
  xen?: boolean;
  rpm?: Rpm;
  ro?: boolean;
  enabled?: boolean;
  product_id?: string | null;
}
export interface ISCSIGlobalEntry {
  id: number;
  basename: string;
  isns_servers: string[];
  listen_port?: number;
  pool_avail_threshold?: number | null;
  alua: boolean;
  iser: boolean;
}
export interface ISCSIGlobalUpdateArgs {
  basename?: string;
  isns_servers?: string[];
  listen_port?: number;
  pool_avail_threshold?: number | null;
  alua?: boolean;
  iser?: boolean;
}
export interface IscsiGroup {
  portal: number;
  initiator?: number | null;
  authmethod?: Authmethod;
  auth?: number | null;
}
export interface IscsiInitiatorCreate {
  initiators?: string[];
  comment?: string;
}
export interface IscsiInitiatorUpdate {
  id?: number;
  initiators?: string[];
  comment?: string;
}
export interface ISCSIPortalAddedEvent {
  id: number;
  fields: ISCSIPortalEntry;
}
export interface ISCSIPortalEntry {
  id: number;
  listen: IscsiPortalIPInfo[];
  tag: number;
  comment?: string;
}
export interface IscsiPortalIPInfo {
  ip: string;
  port: number;
}
export interface ISCSIPortalChangedEvent {
  id: number;
  fields: ISCSIPortalEntry;
}
export interface IscsiPortalCreate {
  listen: IscsiPortalIP[];
  comment?: string;
}
export interface IscsiPortalIP {
  ip: string;
}
export interface ISCSIPortalQueryResultItem {
  id?: number;
  listen?: IscsiPortalIPInfo[];
  tag?: number;
  comment?: string;
}
export interface ISCSIPortalRemovedEvent {
  id: number;
}
export interface IscsiPortalUpdate {
  listen?: IscsiPortalIP[];
  comment?: string;
}
export interface IscsiSession {
  initiator: string;
  initiator_addr: string;
  initiator_alias: string | null;
  target: string;
  target_alias: string;
  header_digest: string | null;
  data_digest: string | null;
  max_data_segment_length: number | null;
  max_receive_data_segment_length: number | null;
  max_xmit_data_segment_length: number | null;
  max_burst_length: number | null;
  first_burst_length: number | null;
  immediate_data: boolean;
  iser: boolean;
  offload: boolean;
}
export interface ISCSITargetAddedEvent {
  id: number;
  fields: ISCSITargetEntryInput;
}
export interface ISCSITargetEntryInput {
  id: number;
  name: string;
  alias?: string | null;
  mode?: IscsiTargetCreateModeInput;
  groups?: IscsiGroup[];
  auth_networks?: string[];
  rel_tgt_id: number;
  iscsi_parameters?: IscsiTargetParameters | null;
}
export interface IscsiTargetParameters {
  QueuedCommands?: (32 | 128) | null;
}
export interface ISCSITargetAuthCredentialAddedEvent {
  id: number;
  fields: ISCSITargetAuthCredentialEntry;
}
export interface ISCSITargetAuthCredentialEntry {
  id: number;
  tag: number;
  user: string;
  secret: string;
  peeruser?: string;
  peersecret?: string;
  discovery_auth?: "NONE" | "CHAP" | "CHAP_MUTUAL";
}
export interface ISCSITargetAuthCredentialChangedEvent {
  id: number;
  fields: ISCSITargetAuthCredentialEntry;
}
export interface ISCSITargetAuthCredentialQueryResultItem {
  id?: number;
  tag?: number;
  user?: string;
  secret?: string;
  peeruser?: string;
  peersecret?: string;
  discovery_auth?: "NONE" | "CHAP" | "CHAP_MUTUAL";
}
export interface ISCSITargetAuthCredentialRemovedEvent {
  id: number;
}
export interface ISCSITargetAuthorizedInitiatorAddedEvent {
  id: number;
  fields: ISCSITargetAuthorizedInitiatorEntry;
}
export interface ISCSITargetAuthorizedInitiatorEntry {
  id: number;
  initiators?: string[];
  comment?: string;
}
export interface ISCSITargetAuthorizedInitiatorChangedEvent {
  id: number;
  fields: ISCSITargetAuthorizedInitiatorEntry;
}
export interface ISCSITargetAuthorizedInitiatorQueryResultItem {
  id?: number;
  initiators?: string[];
  comment?: string;
}
export interface ISCSITargetAuthorizedInitiatorRemovedEvent {
  id: number;
}
export interface ISCSITargetChangedEvent {
  id: number;
  fields: ISCSITargetEntryInput;
}
export interface IscsiTargetCreate {
  name: string;
  alias?: string | null;
  mode?: IscsiTargetCreateModeInput;
  groups?: IscsiGroup[];
  auth_networks?: string[];
  iscsi_parameters?: IscsiTargetParameters | null;
}
export interface ISCSITargetEntry {
  id: number;
  name: string;
  alias?: string | null;
  mode?: IscsiTargetCreateMode;
  groups?: IscsiGroup[];
  auth_networks?: string[];
  rel_tgt_id: number;
  iscsi_parameters?: IscsiTargetParameters | null;
}
export interface ISCSITargetExtentAddedEvent {
  id: number;
  fields: ISCSITargetExtentEntryInput;
}
export interface ISCSITargetExtentEntryInput {
  id: number;
  name: string;
  type?: IscsiExtentCreateTypeInput;
  disk?: string | null;
  serial?: string | null;
  path?: string | null;
  dataset: string | null;
  relative_path: string | null;
  filesize?: string | number;
  blocksize?: Blocksize;
  pblocksize?: boolean;
  avail_threshold?: number | null;
  comment?: string;
  naa: string;
  insecure_tpc?: boolean;
  xen?: boolean;
  rpm?: Rpm;
  ro?: boolean;
  enabled?: boolean;
  vendor: string;
  product_id?: string | null;
  locked: boolean | null;
}
export interface ISCSITargetExtentChangedEvent {
  id: number;
  fields: ISCSITargetExtentEntryInput;
}
export interface ISCSITargetExtentEntry {
  id: number;
  name: string;
  type?: IscsiExtentCreateType;
  disk?: string | null;
  serial?: string | null;
  path?: string | null;
  filesize?: string | number;
  blocksize?: Blocksize;
  pblocksize?: boolean;
  avail_threshold?: number | null;
  comment?: string;
  naa: string;
  insecure_tpc?: boolean;
  xen?: boolean;
  rpm?: Rpm;
  ro?: boolean;
  enabled?: boolean;
  vendor: string;
  product_id?: string | null;
  locked: boolean | null;
}
export interface ISCSITargetExtentQueryResultItem {
  id?: number;
  name?: string;
  type?: IscsiExtentCreateType;
  disk?: string | null;
  serial?: string | null;
  path?: string | null;
  filesize?: string | number;
  blocksize?: Blocksize;
  pblocksize?: boolean;
  avail_threshold?: number | null;
  comment?: string;
  naa?: string;
  insecure_tpc?: boolean;
  xen?: boolean;
  rpm?: Rpm;
  ro?: boolean;
  enabled?: boolean;
  vendor?: string;
  product_id?: string | null;
  locked?: boolean | null;
}
export interface ISCSITargetExtentRemovedEvent {
  id: number;
}
export interface ISCSITargetQueryResultItem {
  id?: number;
  name?: string;
  alias?: string | null;
  mode?: IscsiTargetCreateMode;
  groups?: IscsiGroup[];
  auth_networks?: string[];
  rel_tgt_id?: number;
  iscsi_parameters?: IscsiTargetParameters | null;
}
export interface ISCSITargetRemovedEvent {
  id: number;
}
export interface ISCSITargetToExtentAddedEvent {
  id: number;
  fields: ISCSITargetToExtentEntry;
}
export interface ISCSITargetToExtentEntry {
  id: number;
  target: number;
  lunid: number;
  extent: number;
}
export interface ISCSITargetToExtentChangedEvent {
  id: number;
  fields: ISCSITargetToExtentEntry;
}
export interface IscsiTargetToExtentCreate {
  target: number;
  lunid?: number | null;
  extent: number;
}
export interface ISCSITargetToExtentQueryResultItem {
  id?: number;
  target?: number;
  lunid?: number;
  extent?: number;
}
export interface ISCSITargetToExtentRemovedEvent {
  id: number;
}
export interface IscsiTargetToExtentUpdate {
  id?: number;
  target?: number;
  lunid?: number;
  extent?: number;
}
export interface IscsiTargetUpdate {
  name?: string;
  alias?: string | null;
  mode?: IscsiTargetCreateModeInput;
  groups?: IscsiGroup[];
  auth_networks?: string[];
  iscsi_parameters?: IscsiTargetParameters | null;
}
export interface JBOFAddedEvent {
  id: number;
  fields: JBOFEntry;
}
export interface JBOFEntry {
  id: number;
  description?: string;
  mgmt_ip1: "" | string;
  mgmt_ip2?: "" | string;
  mgmt_username: string;
  mgmt_password: string;
  index: number;
  uuid: string;
}
export interface JBOFChangedEvent {
  id: number;
  fields: JBOFEntry;
}
export interface JBOFCreate {
  description?: string;
  mgmt_ip1: "" | string;
  mgmt_ip2?: "" | string;
  mgmt_username: string;
  mgmt_password: string;
}
export interface JBOFQueryResultItem {
  id?: number;
  description?: string;
  mgmt_ip1?: "" | string;
  mgmt_ip2?: "" | string;
  mgmt_username?: string;
  mgmt_password?: string;
  index?: number;
  uuid?: string;
}
export interface JBOFRemovedEvent {
  id: number;
}
export interface JBOFUpdate {
  description?: string;
  mgmt_ip1?: "" | string;
  mgmt_ip2?: "" | string;
  mgmt_username?: string;
  mgmt_password?: string;
}
export interface KerberosEntry {
  id: number;
  appdefaults_aux: string;
  libdefaults_aux: string;
}
export interface KerberosKeytabAddedEvent {
  id: number;
  fields: KerberosKeytabEntry;
}
export interface KerberosKeytabEntry {
  id: number;
  name: string;
  file: string | null;
}
export interface KerberosKeytabChangedEvent {
  id: number;
  fields: KerberosKeytabEntry;
}
export interface KerberosKeytabCreate {
  name: string;
  file: string | null;
}
export interface KerberosKeytabQueryResultItem {
  id?: number;
  name?: string;
  file?: string | null;
}
export interface KerberosKeytabRemovedEvent {
  id: number;
}
export interface KerberosKeytabUpdate {
  name?: string;
  file?: string | null;
}
export interface KerberosRealmAddedEvent {
  id: number;
  fields: KerberosRealmEntry;
}
export interface KerberosRealmEntry {
  id: number;
  realm: string;
  primary_kdc?: string | null;
  kdc?: string[];
  admin_server?: string[];
  kpasswd_server?: string[];
}
export interface KerberosRealmChangedEvent {
  id: number;
  fields: KerberosRealmEntry;
}
export interface KerberosRealmCreate {
  realm: string;
  primary_kdc?: string | null;
  kdc?: string[];
  admin_server?: string[];
  kpasswd_server?: string[];
}
export interface KerberosRealmQueryResultItem {
  id?: number;
  realm?: string;
  primary_kdc?: string | null;
  kdc?: string[];
  admin_server?: string[];
  kpasswd_server?: string[];
}
export interface KerberosRealmRemovedEvent {
  id: number;
}
export interface KerberosRealmUpdate {
  realm?: string;
  primary_kdc?: string | null;
  kdc?: string[];
  admin_server?: string[];
  kpasswd_server?: string[];
}
export interface KerberosUpdateArgs {
  appdefaults_aux?: string;
  libdefaults_aux?: string;
}
export interface KeychainCredentialAddedEvent {
  id: number;
  fields: KeychainCredentialEntryInput;
}
export interface KeychainCredentialEntryInput {
  id: number;
  name: string;
  type: KeychainCredentialEntryTypeInput;
  attributes: SSHKeyPair | SSHCredentials;
}
export interface SSHKeyPair {
  private_key?: string | null;
  public_key?: string | null;
}
export interface SSHCredentials {
  host: string;
  port?: number;
  username?: string;
  private_key: number;
  remote_host_key: string;
  connect_timeout?: number;
}
export interface KeychainCredentialChangedEvent {
  id: number;
  fields: KeychainCredentialEntryInput;
}
export interface KeychainCredentialCreateSSHCredentialsEntry {
  name: string;
  type: "SSH_CREDENTIALS";
  attributes: SSHCredentials;
}
export interface KeychainCredentialCreateSSHKeyPairEntry {
  name: string;
  type: "SSH_KEY_PAIR";
  attributes: SSHKeyPair;
}
export interface KeychainCredentialDeleteOptions {
  cascade?: boolean;
}
export interface KeychainCredentialEntry {
  id: number;
  name: string;
  type: KeychainCredentialEntryType;
  attributes: SSHKeyPair | SSHCredentials;
}
export interface KeychainCredentialGenerateSshKeyPairResult {
  private_key: string;
  public_key: string;
}
export interface KeychainCredentialQueryResultItem {
  id?: number;
  name?: string;
  type?: KeychainCredentialEntryType;
  attributes?: SSHKeyPair | SSHCredentials;
}
export interface KeychainCredentialRemoteSshHostKeyScanArgs {
  host: string;
  port?: number;
  connect_timeout?: number;
}
export interface KeychainCredentialRemoteSSHSemiautomaticSetup {
  name: string;
  url: string;
  verify_ssl?: boolean;
  token?: string | null;
  admin_username?: string;
  password?: string | null;
  otp_token?: string | null;
  username?: string;
  private_key: number;
  connect_timeout?: number;
  sudo?: boolean;
}
export interface KeychainCredentialRemovedEvent {
  id: number;
}
export interface KeychainCredentialSetupSSHConnectionKeyExisting {
  generate_key?: false;
  existing_key_id: number;
}
export interface KeychainCredentialSetupSSHConnectionKeyNew {
  generate_key?: true;
  name: string;
}
export interface KeychainCredentialSetupSSHConnectionSemiAutomaticSetup {
  url: string;
  verify_ssl?: boolean;
  token?: string | null;
  admin_username?: string;
  password?: string | null;
  otp_token?: string | null;
  username?: string;
  connect_timeout?: number;
  sudo?: boolean;
}
export interface KeychainCredentialUpdateSSHCredentialsEntry {
  name?: string;
  attributes?: SSHCredentials;
}
export interface KeychainCredentialUpdateSSHKeyPairEntry {
  name?: string;
  attributes?: SSHKeyPair;
}
export interface KMIPEntry {
  id: number;
  enabled: boolean;
  manage_sed_disks: boolean;
  manage_zfs_keys: boolean;
  certificate: number | null;
  certificate_authority: number | null;
  port: number;
  server: string | null;
  ssl_version: "PROTOCOL_TLSv1" | "PROTOCOL_TLSv1_1" | "PROTOCOL_TLSv1_2";
}
export interface KMIPUpdateArgs {
  enabled?: boolean;
  manage_sed_disks?: boolean;
  manage_zfs_keys?: boolean;
  certificate?: number | null;
  certificate_authority?: number | null;
  port?: number;
  server?: string | null;
  ssl_version?: "PROTOCOL_TLSv1" | "PROTOCOL_TLSv1_1" | "PROTOCOL_TLSv1_2";
  force_clear?: boolean;
  change_server?: boolean;
  validate?: boolean;
}
export interface LegacyOpt {
  recyclebin?: boolean;
  path_suffix?: string | null;
  hostsallow?: string[];
  hostsdeny?: string[];
  guestok?: boolean;
  streams?: boolean;
  durablehandle?: boolean;
  shadowcopy?: boolean;
  fsrvp?: boolean;
  home?: boolean;
  acl?: boolean;
  afp?: boolean;
  timemachine?: boolean;
  timemachine_quota?: number;
  aapl_name_mangling?: boolean;
  vuid?: string | null;
  auxsmbconf?: string;
}
export interface LegacyOptInput {
  purpose: "LEGACY_SHARE";
  recyclebin?: boolean;
  path_suffix?: string | null;
  hostsallow?: string[];
  hostsdeny?: string[];
  guestok?: boolean;
  streams?: boolean;
  durablehandle?: boolean;
  shadowcopy?: boolean;
  fsrvp?: boolean;
  home?: boolean;
  acl?: boolean;
  afp?: boolean;
  timemachine?: boolean;
  timemachine_quota?: number;
  aapl_name_mangling?: boolean;
  vuid?: string | null;
  auxsmbconf?: string;
}

/* ─────────────────────────────────────────────────────────────────────────────
 * SharingSmbLegacyOptInput / SharingSmbLegacyOptInput2 — HAND-MAINTAINED,
 * as CoreGetJobsItemInput is.
 *
 * Middleware #20256 dropped `streams` from master's SMB share model, and the
 * dump gives every version's events master's models, so this version's
 * `sharing.smb.query` event arms come back as a second, `streams`-less legacy
 * options type. Generation then names the two `SharingSmbLegacyOptInput` and
 * `SharingSmbLegacyOptInput2` instead of `LegacyOptInput`, and later versions
 * import those names from here.
 *
 * The files themselves are frozen and keep the correct shape. Both names point
 * at what this version really sends, so v27.0.0's event payload keeps it too.
 * See `src/generated-hand-maintained.spec.ts`.
 * ───────────────────────────────────────────────────────────────────────────*/
export type SharingSmbLegacyOptInput = LegacyOptInput;
export type SharingSmbLegacyOptInput2 = LegacyOptInput;

/* ─────────────────────────────────────────────────────────────────────────────
 * PoolScrubEntryInput — HAND-MAINTAINED, as SharingSmbLegacyOptInput is.
 *
 * Master's scrub task model changed after this version, and the dump gives
 * every version's events master's models, so this version's `pool.scrub.query`
 * event arms come back naming their payload `PoolScrubEntryInput` instead of
 * `PoolScrubEntry`, and v27.0.0 / v27.1.0 re-export that name from here.
 *
 * The shape the dump gives under that name is `PoolScrubEntry`'s, field for
 * field, so it is an alias of it. See `src/generated-hand-maintained.spec.ts`.
 * ───────────────────────────────────────────────────────────────────────────*/
export type PoolScrubEntryInput = PoolScrubEntry;

/* ─────────────────────────────────────────────────────────────────────────────
 * Event payload "Input" names — HAND-MAINTAINED, as PoolScrubEntryInput is.
 *
 * The 2026-12-10 master dump splits these models' input and output schemas,
 * and the dump gives every version's events master's models, so this version's
 * event arms come back naming their payloads `<Model>Input` (and, where two
 * namespaces carry the same model, `<Namespace><Model>Input` / `...Input2`).
 * v27.0.0 / v27.1.0 re-export those names from here.
 *
 * The shape the dump gives under each name is the frozen model's, field for
 * field, so each is an alias of it. See `src/generated-hand-maintained.spec.ts`.
 * ───────────────────────────────────────────────────────────────────────────*/
export type AcmeDnsAuthenticatorOVHSchemaInput = OVHSchema;
export type AcmeDnsAuthenticatorOVHSchemaInput2 = OVHSchema;
export type AlertServiceEntryInput = AlertServiceEntry;
export type AlertserviceAWSSNSServiceModelInput = AWSSNSServiceModel;
export type AlertserviceAWSSNSServiceModelInput2 = AWSSNSServiceModel;
export type AlertserviceInfluxDBServiceModelInput = InfluxDBServiceModel;
export type AlertserviceInfluxDBServiceModelInput2 = InfluxDBServiceModel;
export type BootEnvironmentEntryInput = BootEnvironmentEntry;
export type DNSAuthenticatorEntryInput = DNSAuthenticatorEntry;
export type GroupEntryInput = GroupEntry;
export type ISCSIPortalEntryInput = ISCSIPortalEntry;
export type IscsiPortalIPInfoInput = IscsiPortalIPInfo;
export type KerberosKeytabEntryInput = KerberosKeytabEntry;
export type NVMetPortSubsysEntryInput = NVMetPortSubsysEntry;
export type NVMetSubsysEntryInput = NVMetSubsysEntry;
export type PrivilegeEntryInput = PrivilegeEntry;
export type ReportingExportersGraphiteExporterInput = GraphiteExporter;
export type ReportingExportersGraphiteExporterInput2 = GraphiteExporter;
export type ReportingExportsEntryInput = ReportingExportsEntry;
export type StaticRouteEntryInput = StaticRouteEntry;
export interface MailEntry {
  fromemail: string;
  fromname: string;
  outgoingserver: string;
  port: number;
  security: Security;
  smtp: boolean;
  user: string | null;
  pass: string | null;
  oauth: MailEntryOAuth | EmptyDict | null;
  id: number;
}
export interface MailEntryOAuth {
  provider: string;
  client_id: string;
  client_secret: string;
  refresh_token: string;
}
export interface MailSendMessage {
  subject: string;
  text?: string;
  html?: string | null;
  to?: string[];
  cc?: string[];
  interval?: number | null;
  channel?: string | null;
  timeout?: number;
  attachments?: boolean;
  queue?: boolean;
  extra_headers?: {
    [k: string]: unknown;
  };
}
export interface MailUpdate {
  fromemail?: string;
  fromname?: string;
  outgoingserver?: string;
  port?: number;
  security?: Security;
  smtp?: boolean;
  user?: string | null;
  pass?: string | null;
  oauth?: MailEntryOAuth | EmptyDict | null;
}
export interface MultiprotocolOpt {
  aapl_name_mangling?: boolean;
}
export interface NetworkConfigurationActivity {
  type: NFS4ACEType;
  activities?: string[];
}
export interface NetworkConfigurationActivityInput {
  type: NFS4ACETypeInput;
  activities?: string[];
}
export interface NetworkConfigurationEntry {
  id: number;
  hostname: string;
  domain: string;
  ipv4gateway: "" | string;
  ipv6gateway: "" | string;
  nameserver1: "" | string;
  nameserver2: "" | string;
  nameserver3: "" | string;
  httpproxy: string;
  hosts: string[];
  domains: string[];
  service_announcement: ServiceAnnouncement;
  activity: NetworkConfigurationActivity;
  hostname_local: string;
  hostname_b?: string | null;
  hostname_virtual?: string | null;
  state: NetWorkConfigurationState;
}
export interface ServiceAnnouncement {
  netbios?: boolean;
  mdns?: boolean;
  wsd?: boolean;
}
export interface NetWorkConfigurationState {
  ipv4gateway: "" | string;
  ipv6gateway: "" | string;
  nameserver1: "" | string;
  nameserver2: "" | string;
  nameserver3: "" | string;
  hosts: string[];
}
export interface NetWorkConfigurationUpdate {
  hostname?: string;
  domain?: string;
  ipv4gateway?: "" | string;
  ipv6gateway?: "" | string;
  nameserver1?: "" | string;
  nameserver2?: "" | string;
  nameserver3?: "" | string;
  httpproxy?: string;
  hosts?: string[];
  domains?: string[];
  service_announcement?: ServiceAnnouncement;
  activity?: NetworkConfigurationActivityInput;
  hostname_b?: string | null;
  hostname_virtual?: string | null;
}
export interface NetworkGeneralSummaryIP {
  IPV4?: string[];
  IPV6?: string[];
}
export interface NetworkGeneralSummaryResult {
  ips: {
    [k: string]: NetworkGeneralSummaryIP;
  };
  default_routes: ("" | string)[];
  nameservers: ("" | string)[];
}
export interface NFS4ACLResult {
  path: string;
  user: string | null;
  group: string | null;
  uid: number | null;
  gid: number | null;
  acltype: "NFS4";
  acl: NFS4ACE[];
  aclflags: NFS4ACL_Flags;
  trivial: boolean;
}
export interface NFSEntry {
  id: number;
  servers: number | null;
  allow_nonroot: boolean;
  protocols: ("NFSV3" | "NFSV4")[];
  v4_krb: boolean;
  v4_domain: string;
  bindip?: string[];
  mountd_port: number | null;
  rpcstatd_port: number | null;
  rpclockd_port: number | null;
  mountd_log: boolean;
  statd_lockd_log: boolean;
  v4_krb_enabled: boolean;
  userd_manage_gids: boolean;
  keytab_has_nfs_spn: boolean;
  managed_nfsd: boolean;
  rdma: boolean;
}
export interface NFSGetNfs3ClientsEntry {
  ip: string;
  export: string;
}
export interface NFSGetNfs3ClientsQueryResultItem {
  ip?: string;
  export?: string;
}
export interface NFSGetNfs4ClientsEntry {
  id: string;
  info: {
    [k: string]: unknown;
  };
  states: {
    [k: string]: unknown;
  }[];
}
export interface NFSGetNfs4ClientsQueryResultItem {
  id?: string;
  info?: {
    [k: string]: unknown;
  };
  states?: {
    [k: string]: unknown;
  }[];
}
export interface NfsShareCreate {
  path: string;
  aliases?: string[];
  comment?: string;
  networks?: string[];
  hosts?: string[];
  ro?: boolean;
  maproot_user?: string | null;
  maproot_group?: string | null;
  mapall_user?: string | null;
  mapall_group?: string | null;
  security?: ("SYS" | "KRB5" | "KRB5I" | "KRB5P")[];
  enabled?: boolean;
  expose_snapshots?: boolean;
}
export interface NfsShareUpdate {
  path?: string;
  aliases?: string[];
  comment?: string;
  networks?: string[];
  hosts?: string[];
  ro?: boolean;
  maproot_user?: string | null;
  maproot_group?: string | null;
  mapall_user?: string | null;
  mapall_group?: string | null;
  security?: ("SYS" | "KRB5" | "KRB5I" | "KRB5P")[];
  enabled?: boolean;
  expose_snapshots?: boolean;
}
export interface NFSUpdateArgs {
  servers?: number | null;
  allow_nonroot?: boolean;
  protocols?: ("NFSV3" | "NFSV4")[];
  v4_krb?: boolean;
  v4_domain?: string;
  bindip?: string[];
  mountd_port?: number | null;
  rpcstatd_port?: number | null;
  rpclockd_port?: number | null;
  mountd_log?: boolean;
  statd_lockd_log?: boolean;
  userd_manage_gids?: boolean;
  rdma?: boolean;
}
export interface NTPServerAddedEvent {
  id: number;
  fields: NTPServerEntry;
}
export interface NTPServerEntry {
  id: number;
  address: string;
  burst?: boolean;
  iburst?: boolean;
  prefer?: boolean;
  minpoll?: number;
  maxpoll?: number;
}
export interface NTPServerChangedEvent {
  id: number;
  fields: NTPServerEntry;
}
export interface NTPServerCreate {
  address: string;
  burst?: boolean;
  iburst?: boolean;
  prefer?: boolean;
  minpoll?: number;
  maxpoll?: number;
  force?: boolean;
}
export interface NTPServerQueryResultItem {
  id?: number;
  address?: string;
  burst?: boolean;
  iburst?: boolean;
  prefer?: boolean;
  minpoll?: number;
  maxpoll?: number;
}
export interface NTPServerRemovedEvent {
  id: number;
}
export interface NTPServerUpdate {
  address?: string;
  burst?: boolean;
  iburst?: boolean;
  prefer?: boolean;
  minpoll?: number;
  maxpoll?: number;
  force?: boolean;
}
export interface NVMetGlobalEntry {
  id: number;
  basenqn: string;
  kernel: boolean;
  ana: boolean;
  rdma: boolean;
  xport_referral: boolean;
}
export interface NVMetGlobalSessionsItem {
  host_traddr: string;
  hostnqn: string;
  subsys_id: number;
  port_id: number;
  ctrl: number;
}
export interface NVMetGlobalSessionsItemQueryResultItem {
  host_traddr?: string;
  hostnqn?: string;
  subsys_id?: number;
  port_id?: number;
  ctrl?: number;
}
export interface NVMetGlobalUpdateArgs {
  basenqn?: string;
  kernel?: boolean;
  ana?: boolean;
  rdma?: boolean;
  xport_referral?: boolean;
}
export interface NVMetHostAddedEvent {
  id: number;
  fields: NVMetHostEntryInput;
}
export interface NVMetHostEntryInput {
  id: number;
  hostnqn: string;
  description?: string;
  dhchap_key?: string | null;
  dhchap_ctrl_key?: string | null;
  dhchap_dhgroup?: ("2048-BIT" | "3072-BIT" | "4096-BIT" | "6144-BIT" | "8192-BIT") | null;
  dhchap_hash?: "SHA-256" | "SHA-384" | "SHA-512";
}
export interface NVMetHostChangedEvent {
  id: number;
  fields: NVMetHostEntryInput;
}
export interface NVMetHostCreate {
  hostnqn: string;
  dhchap_key?: string | null;
  dhchap_ctrl_key?: string | null;
  dhchap_dhgroup?: ("2048-BIT" | "3072-BIT" | "4096-BIT" | "6144-BIT" | "8192-BIT") | null;
  dhchap_hash?: "SHA-256" | "SHA-384" | "SHA-512";
}
export interface NVMetHostDeleteOptions {
  force?: boolean;
}
export interface NVMetHostEntry {
  id: number;
  hostnqn: string;
  dhchap_key?: string | null;
  dhchap_ctrl_key?: string | null;
  dhchap_dhgroup?: ("2048-BIT" | "3072-BIT" | "4096-BIT" | "6144-BIT" | "8192-BIT") | null;
  dhchap_hash?: "SHA-256" | "SHA-384" | "SHA-512";
}
export interface NVMetHostQueryResultItem {
  id?: number;
  hostnqn?: string;
  dhchap_key?: string | null;
  dhchap_ctrl_key?: string | null;
  dhchap_dhgroup?: ("2048-BIT" | "3072-BIT" | "4096-BIT" | "6144-BIT" | "8192-BIT") | null;
  dhchap_hash?: "SHA-256" | "SHA-384" | "SHA-512";
}
export interface NVMetHostRemovedEvent {
  id: number;
}
export interface NVMetHostSubsysAddedEvent {
  id: number;
  fields: NVMetHostSubsysEntryInput;
}
export interface NVMetHostSubsysEntryInput {
  id: number;
  host: NVMetHostEntryInput;
  subsys: NVMetSubsysEntry;
}
export interface NVMetSubsysEntry {
  id: number;
  name: string;
  subnqn?: string | null;
  serial: string;
  allow_any_host?: boolean;
  pi_enable?: boolean | null;
  qid_max?: number | null;
  ieee_oui?: string | null;
  ana?: boolean | null;
  hosts?: number[] | null;
  namespaces?: number[] | null;
  ports?: number[] | null;
}
export interface NVMetHostSubsysChangedEvent {
  id: number;
  fields: NVMetHostSubsysEntryInput;
}
export interface NVMetHostSubsysCreate {
  host_id: number;
  subsys_id: number;
}
export interface NVMetHostSubsysEntry {
  id: number;
  host: NVMetHostEntry;
  subsys: NVMetSubsysEntry;
}
export interface NVMetHostSubsysQueryResultItem {
  id?: number;
  host?: NVMetHostEntry;
  subsys?: NVMetSubsysEntry;
}
export interface NVMetHostSubsysRemovedEvent {
  id: number;
}
export interface NVMetHostSubsysUpdate {
  host_id?: number;
  subsys_id?: number;
}
export interface NVMetHostUpdate {
  hostnqn?: string;
  dhchap_key?: string | null;
  dhchap_ctrl_key?: string | null;
  dhchap_dhgroup?: ("2048-BIT" | "3072-BIT" | "4096-BIT" | "6144-BIT" | "8192-BIT") | null;
  dhchap_hash?: "SHA-256" | "SHA-384" | "SHA-512";
}
export interface NVMetNamespaceAddedEvent {
  id: number;
  fields: NVMetNamespaceEntryInput;
}
export interface NVMetNamespaceEntryInput {
  id: number;
  nsid?: number | null;
  subsys: NVMetSubsysEntry;
  device_type: "ZVOL" | "FILE";
  device_path: string;
  dataset: string | null;
  relative_path: string | null;
  filesize?: number | null;
  device_uuid: string;
  device_nguid: string;
  enabled?: boolean;
  locked: boolean | null;
}
export interface NVMetNamespaceChangedEvent {
  id: number;
  fields: NVMetNamespaceEntryInput;
}
export interface NVMetNamespaceCreate {
  nsid?: number | null;
  device_type: "ZVOL" | "FILE";
  device_path: string;
  filesize?: number | null;
  enabled?: boolean;
  subsys_id: number;
}
export interface NVMetNamespaceDeleteOptions {
  remove?: boolean;
}
export interface NVMetNamespaceEntry {
  id: number;
  nsid?: number | null;
  subsys: NVMetSubsysEntry;
  device_type: "ZVOL" | "FILE";
  device_path: string;
  filesize?: number | null;
  device_uuid: string;
  device_nguid: string;
  enabled?: boolean;
  locked: boolean | null;
}
export interface NVMetNamespaceQueryResultItem {
  id?: number;
  nsid?: number | null;
  subsys?: NVMetSubsysEntry;
  device_type?: "ZVOL" | "FILE";
  device_path?: string;
  filesize?: number | null;
  device_uuid?: string;
  device_nguid?: string;
  enabled?: boolean;
  locked?: boolean | null;
}
export interface NVMetNamespaceRemovedEvent {
  id: number;
}
export interface NVMetNamespaceUpdate {
  nsid?: number | null;
  device_type?: "ZVOL" | "FILE";
  device_path?: string;
  filesize?: number | null;
  enabled?: boolean;
  subsys_id?: number;
}
export interface NVMetPortAddedEvent {
  id: number;
  fields: NVMetPortEntry;
}
export interface NVMetPortEntry {
  id: number;
  index: number;
  addr_trtype: "TCP" | "RDMA" | "FC";
  addr_trsvcid: number | string | null;
  addr_traddr: string;
  addr_adrfam: "IPV4" | "IPV6" | "FC";
  inline_data_size?: number | null;
  max_queue_size?: number | null;
  pi_enable?: boolean | null;
  enabled?: boolean;
}
export interface NVMetPortChangedEvent {
  id: number;
  fields: NVMetPortEntry;
}
export interface NVMetPortCreateFC {
  addr_trtype: "FC";
  addr_traddr: string;
  inline_data_size?: number | null;
  max_queue_size?: number | null;
  pi_enable?: boolean | null;
  enabled?: boolean;
}
export interface NVMetPortCreateRDMATCP {
  addr_trtype: "TCP" | "RDMA";
  addr_trsvcid?: number;
  addr_traddr: "" | string;
  inline_data_size?: number | null;
  max_queue_size?: number | null;
  pi_enable?: boolean | null;
  enabled?: boolean;
}
export interface NVMetPortDeleteOptions {
  force?: boolean;
}
export interface NVMetPortQueryResultItem {
  id?: number;
  index?: number;
  addr_trtype?: "TCP" | "RDMA" | "FC";
  addr_trsvcid?: number | string | null;
  addr_traddr?: string;
  addr_adrfam?: "IPV4" | "IPV6" | "FC";
  inline_data_size?: number | null;
  max_queue_size?: number | null;
  pi_enable?: boolean | null;
  enabled?: boolean;
}
export interface NVMetPortRemovedEvent {
  id: number;
}
export interface NVMetPortSubsysAddedEvent {
  id: number;
  fields: NVMetPortSubsysEntry;
}
export interface NVMetPortSubsysEntry {
  id: number;
  port: NVMetPortEntry;
  subsys: NVMetSubsysEntry;
}
export interface NVMetPortSubsysChangedEvent {
  id: number;
  fields: NVMetPortSubsysEntry;
}
export interface NVMetPortSubsysCreate {
  port_id: number;
  subsys_id: number;
}
export interface NVMetPortSubsysQueryResultItem {
  id?: number;
  port?: NVMetPortEntry;
  subsys?: NVMetSubsysEntry;
}
export interface NVMetPortSubsysRemovedEvent {
  id: number;
}
export interface NVMetPortSubsysUpdate {
  port_id?: number;
  subsys_id?: number;
}
export interface NVMetPortUpdateFC {
  addr_trtype?: "FC";
  addr_traddr?: string;
  inline_data_size?: number | null;
  max_queue_size?: number | null;
  pi_enable?: boolean | null;
  enabled?: boolean;
}
export interface NVMetPortUpdateRDMATCP {
  addr_trtype?: "TCP" | "RDMA";
  addr_trsvcid?: number;
  addr_traddr?: "" | string;
  inline_data_size?: number | null;
  max_queue_size?: number | null;
  pi_enable?: boolean | null;
  enabled?: boolean;
}
export interface NVMetSubsysAddedEvent {
  id: number;
  fields: NVMetSubsysEntry;
}
export interface NVMetSubsysChangedEvent {
  id: number;
  fields: NVMetSubsysEntry;
}
export interface NVMetSubsysCreate {
  name: string;
  subnqn?: string | null;
  allow_any_host?: boolean;
  pi_enable?: boolean | null;
  qid_max?: number | null;
  ieee_oui?: string | null;
  ana?: boolean | null;
}
export interface NVMetSubsysDeleteOptions {
  force?: boolean;
}
export interface NVMetSubsysQueryResultItem {
  id?: number;
  name?: string;
  subnqn?: string | null;
  serial?: string;
  allow_any_host?: boolean;
  pi_enable?: boolean | null;
  qid_max?: number | null;
  ieee_oui?: string | null;
  ana?: boolean | null;
  hosts?: number[] | null;
  namespaces?: number[] | null;
  ports?: number[] | null;
}
export interface NVMetSubsysRemovedEvent {
  id: number;
}
export interface NVMetSubsysUpdate {
  name?: string;
  subnqn?: string | null;
  allow_any_host?: boolean;
  pi_enable?: boolean | null;
  qid_max?: number | null;
  ieee_oui?: string | null;
  ana?: boolean | null;
}
export interface PeriodicSnapshotTaskAddedEvent {
  id: number;
  fields: PeriodicSnapshotTaskEntryInput;
}
export interface PeriodicSnapshotTaskEntryInput {
  id: number;
  dataset: string;
  recursive?: boolean;
  lifetime_value?: number;
  lifetime_unit?: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR";
  enabled?: boolean;
  exclude?: string[];
  naming_schema?: string;
  allow_empty?: boolean;
  schedule?: PoolSnapshotTaskCron;
  vmware_sync: boolean;
  state: unknown;
}
export interface PoolSnapshotTaskCron {
  minute?: string;
  hour?: string;
  dom?: string;
  month?: string;
  dow?: string;
  begin?: string;
  end?: string;
}
export interface PeriodicSnapshotTaskChangedEvent {
  id: number;
  fields: PeriodicSnapshotTaskEntryInput;
}
export interface PeriodicSnapshotTaskEntry {
  dataset: string;
  recursive?: boolean;
  lifetime_value?: number;
  lifetime_unit?: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR";
  enabled?: boolean;
  exclude?: string[];
  naming_schema?: string;
  allow_empty?: boolean;
  schedule?: PoolSnapshotTaskCron;
  id: number;
  state: unknown;
  vmware_sync: boolean;
}
export interface PeriodicSnapshotTaskQueryResultItem {
  dataset?: string;
  recursive?: boolean;
  lifetime_value?: number;
  lifetime_unit?: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR";
  enabled?: boolean;
  exclude?: string[];
  naming_schema?: string;
  allow_empty?: boolean;
  schedule?: PoolSnapshotTaskCron;
  id?: number;
  state?: unknown;
  vmware_sync?: boolean;
}
export interface PeriodicSnapshotTaskRemovedEvent {
  id: number;
}
export interface PoolAddedEvent {
  id: number;
  fields: PoolEntryInput;
}
export interface PoolEntryInput {
  id: number;
  name: string;
  guid: string;
  all_sed: boolean | null;
  status: string;
  path: string;
  scan: PoolScan | null;
  expand: {
    [k: string]: unknown;
  } | null;
  is_upgraded?: boolean;
  healthy: boolean;
  warning: boolean;
  status_code: string | null;
  status_detail: string | null;
  size: number | null;
  allocated: number | null;
  free: number | null;
  freeing: number | null;
  dedup_table_size: number | null;
  dedup_table_quota: string | null;
  fragmentation: string | null;
  size_str: string | null;
  allocated_str: string | null;
  free_str: string | null;
  freeing_str: string | null;
  autotrim: {
    [k: string]: unknown;
  };
  topology: PoolTopology | null;
}
export interface PoolScan {
  function: Function;
  state: PoolScanStateInput;
  start_time: {$date: number};
  end_time: {$date: number} | null;
  percentage: number;
  bytes_to_process: number;
  bytes_processed: number;
  bytes_issued: number;
  pause: {$date: number} | null;
  errors: number;
  total_secs_left: number | null;
}
export interface PoolAttach {
  target_vdev: string;
  new_disk: string;
  allow_duplicate_serials?: boolean;
}
export interface PoolAttachment {
  type: string;
  service: string | null;
  attachments: string[];
}
export interface PoolChangedEvent {
  id: number;
  fields: PoolEntryInput;
}
export interface PoolCreate {
  name: string;
  encryption?: boolean;
  dedup_table_quota?: "AUTO" | "CUSTOM" | null;
  dedup_table_quota_value?: number | null;
  deduplication?: PoolCreateDeduplication;
  checksum?: PoolCreateChecksum;
  encryption_options?: PoolCreateEncryptionOptions;
  topology: PoolCreateTopology;
  allow_duplicate_serials?: boolean;
}
export interface PoolCreateEncryptionOptions {
  generate_key?: boolean;
  pbkdf2iters?: number;
  algorithm?: Algorithm;
  passphrase?: string | null;
  key?: string | null;
}
export interface PoolCreateTopology {
  /**
   * @minItems 1
   */
  data: [
    PoolCreateTopologyDataVdevDRAID | PoolCreateTopologyDataVdevNonDRAID,
    ...(PoolCreateTopologyDataVdevDRAID | PoolCreateTopologyDataVdevNonDRAID)[]
  ];
  special?: PoolCreateTopologySpecialVdev[];
  dedup?: PoolCreateTopologyDedupVdev[];
  cache?: PoolCreateTopologyCacheVdev[];
  log?: PoolCreateTopologyLogVdev[];
  spares?: string[];
}
export interface PoolCreateTopologyDataVdevDRAID {
  type: PoolCreateTopologyDataVdevDRAIDTypeInput;
  disks: string[];
  draid_data_disks?: number | null;
  draid_spare_disks?: number;
}
export interface PoolCreateTopologyDataVdevNonDRAID {
  type: "RAIDZ1" | "RAIDZ2" | "RAIDZ3" | "MIRROR" | "STRIPE";
  disks: string[];
}
export interface PoolCreateTopologySpecialVdev {
  type: "MIRROR" | "STRIPE";
  disks: string[];
}
export interface PoolCreateTopologyDedupVdev {
  type: "MIRROR" | "STRIPE";
  disks: string[];
}
export interface PoolCreateTopologyCacheVdev {
  type: "STRIPE";
  disks: string[];
}
export interface PoolCreateTopologyLogVdev {
  type: "MIRROR" | "STRIPE";
  disks: string[];
}
export interface PoolDatasetAddedEvent {
  id: string;
  fields: PoolDatasetEntry;
}
/**
 * The dump's event-side render of `PoolDatasetEntry`, held as an alias.
 *
 * The dump declares this name with v26's shape — `tier`, and the six dataset
 * properties nested under `user_properties` — which no v25.10 module has. The
 * name cannot simply go: `MANIFEST.md` is regenerated on every run and records
 * it as introduced here. So it stays, pointing at what this version really
 * sends.
 *
 * That matters because `<X>EntryInput` is how this file names payload types
 * that *are* wired up — `SharingNFSEntryInput` is
 * `SharingNFSChangedEvent['fields']` — so a consumer reaching for the
 * `pool.dataset.query` payload type lands here, and here is now the same type
 * the payload above actually uses.
 */
export type PoolDatasetEntryInput = PoolDatasetEntry;

export interface PoolDatasetEntryUserProperties {
  comments?: PoolDatasetEntryProperty;
  quota_warning?: PoolDatasetEntryProperty;
  quota_critical?: PoolDatasetEntryProperty;
  refquota_warning?: PoolDatasetEntryProperty;
  refquota_critical?: PoolDatasetEntryProperty;
  managedby?: PoolDatasetEntryProperty;
  [k: string]: unknown;
}
export interface PoolDatasetEntryProperty {
  parsed?: unknown;
  rawvalue?: string | null;
  value?: string | null;
  source?: string | null;
  source_info?: unknown;
}
export interface TierInfo {
  tier_type: "REGULAR" | "PERFORMANCE";
  tier_job?: ZfsTierRewriteJobEntry | null;
}
export interface ZfsTierRewriteJobEntry {
  tier_job_id: string;
  dataset_name: string;
  job_uuid: string;
  status: ZfsTierRewriteJobEntryStatusInput;
}
export interface PoolDatasetChangedEvent {
  id: string;
  fields: PoolDatasetEntry;
}
export interface PoolDatasetChangeKeyOptions {
  generate_key?: boolean;
  key_file?: boolean;
  pbkdf2iters?: number;
  passphrase?: string | null;
  key?: string | null;
}
export interface PoolDatasetChecksumChoicesResult {
  ON: "ON";
  FLETCHER2: "FLETCHER2";
  FLETCHER4: "FLETCHER4";
  SHA256: "SHA256";
  SHA512: "SHA512";
  SKEIN: "SKEIN";
  EDONR: "EDONR";
  BLAKE3: "BLAKE3";
}
export interface PoolDatasetCreateFilesystem {
  name: string;
  comments?: string;
  sync?: Sync;
  snapdev?: Snapdev;
  compression?: Compression;
  exec?: Exec;
  managedby?: string;
  quota_warning?: number | "INHERIT";
  quota_critical?: number | "INHERIT";
  refquota_warning?: number | "INHERIT";
  refquota_critical?: number | "INHERIT";
  reservation?: number;
  refreservation?: number;
  special_small_block_size?: number | "INHERIT";
  copies?: number | "INHERIT";
  snapdir?: Snapdir;
  deduplication?: PoolDatasetCreateFilesystemDeduplication;
  checksum?: PoolDatasetCreateFilesystemChecksum;
  readonly?: PoolDatasetCreateFilesystemReadonlyInput;
  share_type?: "GENERIC" | "MULTIPROTOCOL" | "NFS" | "SMB" | "APPS";
  encryption_options?: PoolCreateEncryptionOptions;
  encryption?: boolean;
  inherit_encryption?: boolean;
  user_properties?: PoolDatasetCreateUserProperty[];
  create_ancestors?: boolean;
  type?: "FILESYSTEM";
  aclmode?: Aclmode;
  acltype?: PoolDatasetCreateFilesystemAcltypeInput;
  atime?: Atime;
  casesensitivity?: Casesensitivity;
  quota?: number | (0 | null);
  refquota?: number | (0 | null);
  recordsize?: string;
}
export interface PoolDatasetCreateUserProperty {
  key: string;
  value: string;
}
export interface PoolDatasetCreateVolume {
  name: string;
  comments?: string;
  sync?: Sync;
  snapdev?: Snapdev;
  compression?: Compression;
  exec?: Exec;
  managedby?: string;
  quota_warning?: number | "INHERIT";
  quota_critical?: number | "INHERIT";
  refquota_warning?: number | "INHERIT";
  refquota_critical?: number | "INHERIT";
  reservation?: number;
  refreservation?: number;
  special_small_block_size?: number | "INHERIT";
  copies?: number | "INHERIT";
  snapdir?: Snapdir;
  deduplication?: PoolDatasetCreateFilesystemDeduplication;
  checksum?: PoolDatasetCreateFilesystemChecksum;
  readonly?: PoolDatasetCreateFilesystemReadonlyInput;
  share_type?: "GENERIC" | "MULTIPROTOCOL" | "NFS" | "SMB" | "APPS";
  encryption_options?: PoolCreateEncryptionOptions;
  encryption?: boolean;
  inherit_encryption?: boolean;
  user_properties?: PoolDatasetCreateUserProperty[];
  create_ancestors?: boolean;
  type?: "VOLUME";
  force_size?: boolean;
  sparse?: boolean;
  volsize: number;
  volblocksize?: Volblocksize;
}
export interface PoolDatasetDatasetQuota {
  used_bytes?: number;
  quota?: number;
  quota_type?: "DATASET";
  id?: string;
  name?: string;
  refquota?: number;
}
export interface PoolDatasetDeleteOptions {
  recursive?: boolean;
  force?: boolean;
}
export interface PoolDatasetEncryptionSummary {
  name: string;
  key_format: string;
  key_present_in_database: boolean;
  valid_key: boolean;
  locked: boolean;
  unlock_error: string | null;
  unlock_successful: boolean;
}
export interface PoolDatasetEncryptionSummaryOptions {
  key_file?: boolean;
  force?: boolean;
  datasets?: PoolDatasetEncryptionSummaryOptionsDataset[];
}
export interface PoolDatasetEncryptionSummaryOptionsDataset {
  force?: boolean;
  name: string;
  key?: string;
  passphrase?: string;
}
export interface PoolDatasetEntry {
  id?: string;
  type?: string;
  name?: string;
  pool?: string;
  encrypted?: boolean;
  encryption_root?: string | null;
  key_loaded?: boolean | null;
  children?: unknown[];
  user_properties?: {
    [k: string]: unknown;
  };
  locked?: boolean;
  comments?: PoolDatasetEntryProperty;
  quota_warning?: PoolDatasetEntryProperty;
  quota_critical?: PoolDatasetEntryProperty;
  refquota_warning?: PoolDatasetEntryProperty;
  refquota_critical?: PoolDatasetEntryProperty;
  managedby?: PoolDatasetEntryProperty;
  deduplication?: PoolDatasetEntryProperty;
  aclmode?: PoolDatasetEntryProperty;
  acltype?: PoolDatasetEntryProperty;
  xattr?: PoolDatasetEntryProperty;
  atime?: PoolDatasetEntryProperty;
  casesensitivity?: PoolDatasetEntryProperty;
  checksum?: PoolDatasetEntryProperty;
  exec?: PoolDatasetEntryProperty;
  sync?: PoolDatasetEntryProperty;
  compression?: PoolDatasetEntryProperty;
  compressratio?: PoolDatasetEntryProperty;
  origin?: PoolDatasetEntryProperty;
  quota?: PoolDatasetEntryProperty;
  refquota?: PoolDatasetEntryProperty;
  reservation?: PoolDatasetEntryProperty;
  refreservation?: PoolDatasetEntryProperty;
  copies?: PoolDatasetEntryProperty;
  snapdir?: PoolDatasetEntryProperty;
  readonly?: PoolDatasetEntryProperty;
  recordsize?: PoolDatasetEntryProperty;
  sparse?: PoolDatasetEntryProperty;
  volsize?: PoolDatasetEntryProperty;
  volblocksize?: PoolDatasetEntryProperty;
  key_format?: PoolDatasetEntryProperty;
  encryption_algorithm?: PoolDatasetEntryProperty;
  used?: PoolDatasetEntryProperty;
  usedbychildren?: PoolDatasetEntryProperty;
  usedbydataset?: PoolDatasetEntryProperty;
  usedbyrefreservation?: PoolDatasetEntryProperty;
  usedbysnapshots?: PoolDatasetEntryProperty;
  available?: PoolDatasetEntryProperty;
  special_small_block_size?: PoolDatasetEntryProperty;
  pbkdf2iters?: PoolDatasetEntryProperty;
  creation?: PoolDatasetEntryProperty;
  snapdev?: PoolDatasetEntryProperty;
  mountpoint?: string | null;
  [k: string]: unknown;
}
export interface PoolDatasetLockOptions {
  force_umount?: boolean;
}
export interface PoolDatasetProjectQuota {
  used_bytes?: number;
  quota?: number;
  quota_type?: "PROJECT";
  id?: number;
  obj_used?: number;
  obj_quota?: number;
}
export interface PoolDatasetQueryResultItem {
  id?: string;
  type?: string;
  name?: string;
  pool?: string;
  encrypted?: boolean;
  encryption_root?: string | null;
  key_loaded?: boolean | null;
  children?: unknown[];
  user_properties?: {
    [k: string]: unknown;
  };
  locked?: boolean;
  comments?: PoolDatasetEntryProperty;
  quota_warning?: PoolDatasetEntryProperty;
  quota_critical?: PoolDatasetEntryProperty;
  refquota_warning?: PoolDatasetEntryProperty;
  refquota_critical?: PoolDatasetEntryProperty;
  managedby?: PoolDatasetEntryProperty;
  deduplication?: PoolDatasetEntryProperty;
  aclmode?: PoolDatasetEntryProperty;
  acltype?: PoolDatasetEntryProperty;
  xattr?: PoolDatasetEntryProperty;
  atime?: PoolDatasetEntryProperty;
  casesensitivity?: PoolDatasetEntryProperty;
  checksum?: PoolDatasetEntryProperty;
  exec?: PoolDatasetEntryProperty;
  sync?: PoolDatasetEntryProperty;
  compression?: PoolDatasetEntryProperty;
  compressratio?: PoolDatasetEntryProperty;
  origin?: PoolDatasetEntryProperty;
  quota?: PoolDatasetEntryProperty;
  refquota?: PoolDatasetEntryProperty;
  reservation?: PoolDatasetEntryProperty;
  refreservation?: PoolDatasetEntryProperty;
  copies?: PoolDatasetEntryProperty;
  snapdir?: PoolDatasetEntryProperty;
  readonly?: PoolDatasetEntryProperty;
  recordsize?: PoolDatasetEntryProperty;
  sparse?: PoolDatasetEntryProperty;
  volsize?: PoolDatasetEntryProperty;
  volblocksize?: PoolDatasetEntryProperty;
  key_format?: PoolDatasetEntryProperty;
  encryption_algorithm?: PoolDatasetEntryProperty;
  used?: PoolDatasetEntryProperty;
  usedbychildren?: PoolDatasetEntryProperty;
  usedbydataset?: PoolDatasetEntryProperty;
  usedbyrefreservation?: PoolDatasetEntryProperty;
  usedbysnapshots?: PoolDatasetEntryProperty;
  available?: PoolDatasetEntryProperty;
  special_small_block_size?: PoolDatasetEntryProperty;
  pbkdf2iters?: PoolDatasetEntryProperty;
  creation?: PoolDatasetEntryProperty;
  snapdev?: PoolDatasetEntryProperty;
  mountpoint?: string | null;
  [k: string]: unknown;
}
export interface PoolDatasetRemovedEvent {
  id: string;
}
export interface PoolDatasetRenameOptions {
  new_name: string;
  recursive?: boolean;
  force?: boolean;
}
export interface PoolDatasetSetQuota {
  quota_type: "DATASET" | "USER" | "USEROBJ" | "GROUP" | "GROUPOBJ";
  id: string;
  quota_value: number | null;
}
export interface PoolDatasetUnlock {
  unlocked: string[];
  failed: {
    [k: string]: unknown;
  };
}
export interface PoolDatasetUnlockOptions {
  force?: boolean;
  key_file?: boolean;
  recursive?: boolean;
  toggle_attachments?: boolean;
  datasets?: PoolDatasetUnlockOptionsDataset[];
}
export interface PoolDatasetUnlockOptionsDataset {
  force?: boolean;
  name: string;
  key?: string;
  passphrase?: string;
  recursive?: boolean;
}
export interface PoolDatasetUpdate {
  comments?: string;
  sync?: Sync;
  snapdev?: Snapdev;
  compression?: Compression;
  exec?: Exec;
  managedby?: string;
  quota_warning?: number | "INHERIT";
  quota_critical?: number | "INHERIT";
  refquota_warning?: number | "INHERIT";
  refquota_critical?: number | "INHERIT";
  reservation?: number;
  refreservation?: number;
  special_small_block_size?: number | "INHERIT";
  copies?: number | "INHERIT";
  snapdir?: Snapdir;
  deduplication?: PoolDatasetCreateFilesystemDeduplication;
  checksum?: PoolDatasetCreateFilesystemChecksum;
  readonly?: PoolDatasetCreateFilesystemReadonlyInput;
  user_properties?: PoolDatasetCreateUserProperty[];
  create_ancestors?: boolean;
  force_size?: boolean;
  volsize?: number;
  aclmode?: Aclmode;
  acltype?: PoolDatasetCreateFilesystemAcltypeInput;
  atime?: Atime;
  quota?: number | (0 | null);
  refquota?: number | (0 | null);
  recordsize?: string;
  user_properties_update?: PoolDatasetUpdateUserProperty[];
}
export interface PoolDatasetUpdateUserProperty {
  key: string;
  value?: string;
  remove?: boolean;
}
export interface PoolDatasetUserGroupQuota {
  used_bytes?: number;
  quota?: number;
  quota_type?: "USER" | "GROUP";
  id?: number;
  name?: string | null;
  obj_used?: number;
  obj_quota?: number;
}
export interface PoolDdtPruneArgs {
  pool_name: string;
  percentage?: number | null;
  days?: number | null;
}
export interface PoolDetachOptions {
  label: string;
  wipe?: boolean;
}
export interface PoolEntry {
  id: number;
  name: string;
  guid: string;
  status: string;
  path: string;
  scan: {
    [k: string]: unknown;
  } | null;
  expand: {
    [k: string]: unknown;
  } | null;
  is_upgraded?: boolean;
  healthy: boolean;
  warning: boolean;
  status_code: string | null;
  status_detail: string | null;
  size: number | null;
  allocated: number | null;
  free: number | null;
  freeing: number | null;
  dedup_table_size: number | null;
  dedup_table_quota: string | null;
  fragmentation: string | null;
  size_str: string | null;
  allocated_str: string | null;
  free_str: string | null;
  freeing_str: string | null;
  autotrim: {
    [k: string]: unknown;
  };
  topology: PoolTopology | null;
}
export interface PoolExport {
  cascade?: boolean;
  restart_services?: boolean;
  destroy?: boolean;
}
export interface PoolImportFind {
  name: string;
  guid: string;
  status: string;
  hostname: string;
}
export interface PoolImportPoolArgs {
  guid: string;
  name?: string | null;
}
export interface PoolLabel {
  label: string;
}
export interface PoolProcess {
  pid: number;
  name: string;
  service: string | null;
  cmdline: string | null;
}
export interface PoolQueryResultItem {
  id?: number;
  name?: string;
  guid?: string;
  status?: string;
  path?: string;
  scan?: {
    [k: string]: unknown;
  } | null;
  expand?: {
    [k: string]: unknown;
  } | null;
  is_upgraded?: boolean;
  healthy?: boolean;
  warning?: boolean;
  status_code?: string | null;
  status_detail?: string | null;
  size?: number | null;
  allocated?: number | null;
  free?: number | null;
  freeing?: number | null;
  dedup_table_size?: number | null;
  dedup_table_quota?: string | null;
  fragmentation?: string | null;
  size_str?: string | null;
  allocated_str?: string | null;
  free_str?: string | null;
  freeing_str?: string | null;
  autotrim?: {
    [k: string]: unknown;
  };
  topology?: PoolTopology | null;
}
export interface PoolRemovedEvent {
  id: number;
}
export interface PoolReplace {
  label: string;
  disk: string;
  force?: boolean;
  preserve_settings?: boolean;
  preserve_description?: boolean;
}
export interface PoolResilverEntry {
  id: number;
  begin?: string;
  end?: string;
  enabled?: boolean;
  weekday?: number[];
}
export interface PoolResilverUpdate {
  begin?: string;
  end?: string;
  enabled?: boolean;
  weekday?: number[];
}
export interface PoolScanChangedEvent {
  name: string;
  scan: PoolScan;
}
export interface PoolScrubAddedEvent {
  id: number;
  fields: PoolScrubEntry;
}
export interface PoolScrubEntry {
  pool: number;
  threshold?: number;
  description?: string;
  schedule?: PoolScrubCron;
  enabled?: boolean;
  id: number;
  pool_name: string;
}
export interface PoolScrubCron {
  minute?: string;
  hour?: string;
  dom?: string;
  month?: string;
  dow?: string;
}
export interface PoolScrubChangedEvent {
  id: number;
  fields: PoolScrubEntry;
}
export interface PoolScrubCreate {
  pool: number;
  threshold?: number;
  description?: string;
  schedule?: PoolScrubCron;
  enabled?: boolean;
}
export interface PoolScrubQueryResultItem {
  pool?: number;
  threshold?: number;
  description?: string;
  schedule?: PoolScrubCron;
  enabled?: boolean;
  id?: number;
  pool_name?: string;
}
export interface PoolScrubRemovedEvent {
  id: number;
}
export interface PoolScrubUpdate {
  pool?: number;
  threshold?: number;
  description?: string;
  schedule?: PoolScrubCron;
  enabled?: boolean;
}
export interface PoolSnapshotAddedEvent {
  id: string;
  fields: PoolSnapshotEntryInput;
}
export interface PoolSnapshotEntryInput {
  id: string;
  properties: {
    [k: string]: PoolSnapshotEntryPropertyFieldsInput;
  };
  pool: string;
  name: string;
  type: "SNAPSHOT";
  snapshot_name: string;
  dataset: string;
  createtxg: string;
  holds?: PoolSnapshotHoldTag;
  retention?: (PoolSnapshotRetentionPST | PoolSnapshotRetentionProperty) | null;
}
export interface PoolSnapshotEntryPropertyFieldsInput {
  value: string;
  rawvalue: string;
  source: SourceInput;
  parsed: unknown;
}
export interface PoolSnapshotHoldTag {
  truenas?: number;
}
export interface PoolSnapshotRetentionPST {
  datetime: {$date: number};
  source: "periodic_snapshot_task";
  periodic_snapshot_task_id: number;
}
export interface PoolSnapshotRetentionProperty {
  datetime: {$date: number};
  source: "property";
}
export interface PoolSnapshotChangedEvent {
  id: string;
  fields: PoolSnapshotEntryInput;
}
export interface PoolSnapshotCloneArgs {
  snapshot: string;
  dataset_dst: string;
  dataset_properties?: {
    [k: string]: unknown;
  };
}
export interface PoolSnapshotCreateUpdateEntry {
  id: string;
  properties: {
    [k: string]: PoolSnapshotEntryPropertyFields;
  };
  pool: string;
  name: string;
  type: "SNAPSHOT";
  snapshot_name: string;
  dataset: string;
  createtxg: string;
}
export interface PoolSnapshotEntryPropertyFields {
  value: string;
  rawvalue: string;
  source: PoolSnapshotEntryPropertyFieldsSource;
  parsed: unknown;
}
export interface PoolSnapshotCreateWithName {
  dataset: string;
  recursive?: boolean;
  exclude?: string[];
  vmware_sync?: boolean;
  properties?: {
    [k: string]: unknown;
  };
  name: string;
}
export interface PoolSnapshotCreateWithSchema {
  dataset: string;
  recursive?: boolean;
  exclude?: string[];
  vmware_sync?: boolean;
  properties?: {
    [k: string]: unknown;
  };
  naming_schema: string;
}
export interface PoolSnapshotDeleteOptions {
  defer?: boolean;
  recursive?: boolean;
}
export interface PoolSnapshotEntry {
  id: string;
  properties: {
    [k: string]: PoolSnapshotEntryPropertyFields;
  };
  pool: string;
  name: string;
  type: "SNAPSHOT";
  snapshot_name: string;
  dataset: string;
  createtxg: string;
  holds?: PoolSnapshotHoldTag;
  retention?: (PoolSnapshotRetentionPST | PoolSnapshotRetentionProperty) | null;
}
export interface PoolSnapshotHoldOptions {
  recursive?: boolean;
}
export interface PoolSnapshotQueryResultItem {
  id?: string;
  properties?: {
    [k: string]: PoolSnapshotEntryPropertyFields;
  };
  pool?: string;
  name?: string;
  type?: "SNAPSHOT";
  snapshot_name?: string;
  dataset?: string;
  createtxg?: string;
  holds?: PoolSnapshotHoldTag;
  retention?: (PoolSnapshotRetentionPST | PoolSnapshotRetentionProperty) | null;
}
export interface PoolSnapshotReleaseOptions {
  recursive?: boolean;
}
export interface PoolSnapshotRemovedEvent {
  id: string;
}
export interface PoolSnapshotRenameOptions {
  new_name: string;
  force?: boolean;
}
export interface PoolSnapshotRollbackOptions {
  recursive?: boolean;
  recursive_clones?: boolean;
  force?: boolean;
  recursive_rollback?: boolean;
}
export interface PoolSnapshotTaskCreate {
  dataset: string;
  recursive?: boolean;
  lifetime_value?: number;
  lifetime_unit?: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR";
  enabled?: boolean;
  exclude?: string[];
  naming_schema?: string;
  allow_empty?: boolean;
  schedule?: PoolSnapshotTaskCron;
}
export interface PoolSnapshotTaskDBEntry {
  dataset: string;
  recursive?: boolean;
  lifetime_value?: number;
  lifetime_unit?: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR";
  enabled?: boolean;
  exclude?: string[];
  naming_schema?: string;
  allow_empty?: boolean;
  schedule?: PoolSnapshotTaskCron;
  id: number;
  state: string;
}
export interface PoolSnapshotTaskDBEntryInput {
  id: number;
  dataset: string;
  recursive?: boolean;
  lifetime_value?: number;
  lifetime_unit?: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR";
  enabled?: boolean;
  exclude?: string[];
  naming_schema?: string;
  allow_empty?: boolean;
  schedule?: PoolSnapshotTaskCron;
  state: string;
}
export interface PoolSnapshotTaskDeleteOptions {
  fixate_removal_date?: boolean;
}
export interface PoolSnapshotTaskUpdate {
  dataset?: string;
  recursive?: boolean;
  lifetime_value?: number;
  lifetime_unit?: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR";
  enabled?: boolean;
  exclude?: string[];
  naming_schema?: string;
  allow_empty?: boolean;
  schedule?: PoolSnapshotTaskCron;
  fixate_removal_date?: boolean;
}
export interface PoolSnapshotTaskUpdateWillChangeRetentionFor {
  dataset?: string;
  recursive?: boolean;
  lifetime_value?: number;
  lifetime_unit?: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR";
  enabled?: boolean;
  exclude?: string[];
  naming_schema?: string;
  allow_empty?: boolean;
  schedule?: PoolSnapshotTaskCron;
}
export interface PoolSnapshotUpdate {
  user_properties_update?: PoolSnapshotUserPropertyUpdate[];
  user_properties_remove?: string[];
}
export interface PoolSnapshotUserPropertyUpdate {
  key: string;
  value: string;
}
export interface PoolUpdate {
  dedup_table_quota?: "AUTO" | "CUSTOM" | null;
  dedup_table_quota_value?: number | null;
  topology?: PoolUpdateTopology;
  allow_duplicate_serials?: boolean;
  autotrim?: Autotrim;
}
export interface PoolUpdateTopology {
  data?: (PoolCreateTopologyDataVdevDRAID | PoolCreateTopologyDataVdevNonDRAID)[];
  special?: PoolCreateTopologySpecialVdev[];
  dedup?: PoolCreateTopologyDedupVdev[];
  cache?: PoolCreateTopologyCacheVdev[];
  log?: PoolCreateTopologyLogVdev[];
  spares?: string[];
}
export interface POSIXACLResult {
  path: string;
  user: string | null;
  group: string | null;
  uid: number | null;
  gid: number | null;
  acltype: "POSIX1E";
  acl: POSIXACE[];
  trivial: boolean;
}
export interface PrivateDatasetOpt {
  dataset_naming_schema?: string | null;
  auto_quota?: number;
  aapl_name_mangling?: boolean;
}
export interface PrivilegeAddedEvent {
  id: number;
  fields: PrivilegeEntry;
}
export interface PrivilegeEntry {
  id: number;
  builtin_name: string | null;
  name: string;
  local_groups: (GroupEntry | UnmappedGroupEntry)[];
  ds_groups: (GroupEntry | UnmappedGroupEntry)[];
  roles?: string[];
  web_shell: boolean;
}
export interface UnmappedGroupEntry {
  gid: number | null;
  sid: string | null;
  group: null;
}
export interface PrivilegeChangedEvent {
  id: number;
  fields: PrivilegeEntry;
}
export interface PrivilegeCreate {
  name: string;
  local_groups?: number[];
  ds_groups?: (number | string)[];
  roles?: string[];
  web_shell: boolean;
}
export interface PrivilegeQueryResultItem {
  id?: number;
  builtin_name?: string | null;
  name?: string;
  local_groups?: (GroupEntry | UnmappedGroupEntry)[];
  ds_groups?: (GroupEntry | UnmappedGroupEntry)[];
  roles?: string[];
  web_shell?: boolean;
}
export interface PrivilegeRemovedEvent {
  id: number;
}
export interface PrivilegeRolesEntry {
  name: string;
  title: string;
  includes: string[];
  builtin: boolean;
  stig: STIGType | null;
}
export interface PrivilegeRolesQueryResultItem {
  name?: string;
  title?: string;
  includes?: string[];
  builtin?: boolean;
  stig?: STIGType | null;
}
export interface PrivilegeUpdate {
  name?: string;
  local_groups?: number[];
  ds_groups?: (number | string)[];
  roles?: string[];
  web_shell?: boolean;
}
export interface PropertyValue {
  raw: string;
  source: SourceValue | null;
  value: number | string | boolean | null;
}
export interface SourceValue {
  type: SourceValueType;
  value: string | null;
}
export interface RdmaCardConfig {
  name: string;
  serial: string;
  product: string;
  part_number: string;
  links: RdmaLinkConfig[];
}
export interface RdmaLinkConfig {
  rdma: string;
  netdev: string;
}
export interface RemoteInfo {
  platform: string;
  version: string;
  codename: string;
  license: {
    [k: string]: unknown;
  } | null;
  system_serial: string;
  hostname: string;
  uptime_seconds: number;
  datetime: {$date: number};
}
export interface ReplicationAddedEvent {
  id: number;
  fields: ReplicationEntryInput;
}
export interface ReplicationEntryInput {
  id: number;
  name: string;
  direction: CloudSyncCreateDirectionInput;
  transport: ReplicationCountEligibleManualSnapshotsTransportInput;
  ssh_credentials?: KeychainCredentialEntryInput | null;
  netcat_active_side?: ("LOCAL" | "REMOTE") | null;
  netcat_active_side_listen_address?: string | null;
  netcat_active_side_port_min?: number | null;
  netcat_active_side_port_max?: number | null;
  netcat_passive_side_connect_address?: string | null;
  sudo?: boolean;
  /**
   * @minItems 1
   */
  source_datasets: [string, ...string[]];
  target_dataset: string;
  recursive: boolean;
  exclude?: string[];
  properties?: boolean;
  properties_exclude?: string[];
  properties_override?: {
    [k: string]: string;
  };
  replicate?: boolean;
  encryption?: boolean;
  encryption_inherit?: boolean | null;
  encryption_key?: string | null;
  encryption_key_format?: ("HEX" | "PASSPHRASE") | null;
  encryption_key_location?: string | null;
  periodic_snapshot_tasks: PoolSnapshotTaskDBEntryInput[];
  naming_schema?: string[];
  also_include_naming_schema?: string[];
  name_regex?: string | null;
  auto: boolean;
  schedule?: ReplicationTimeCronModel | null;
  restrict_schedule?: ReplicationTimeCronModel | null;
  only_matching_schedule?: boolean;
  allow_from_scratch?: boolean;
  readonly?: ReplicationCreateReadonlyInput;
  hold_pending_snapshots?: boolean;
  retention_policy: "SOURCE" | "CUSTOM" | "NONE";
  lifetime_value?: number | null;
  lifetime_unit?: ("HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR") | null;
  lifetimes?: ReplicationLifetimeModel[];
  compression?: ("LZ4" | "PIGZ" | "PLZIP") | null;
  speed_limit?: number | null;
  large_block?: boolean;
  embed?: boolean;
  compressed?: boolean;
  retries?: number;
  logging_level?: ("DEBUG" | "INFO" | "WARNING" | "ERROR") | null;
  enabled?: boolean;
  state: {
    [k: string]: unknown;
  };
  job: {
    [k: string]: unknown;
  } | null;
  has_encrypted_dataset_keys: boolean;
}
export interface ReplicationTimeCronModel {
  minute?: string;
  hour?: string;
  dom?: string;
  month?: string;
  dow?: string;
  begin?: string;
  end?: string;
}
export interface ReplicationLifetimeModel {
  schedule: CronModel;
  lifetime_value: number;
  lifetime_unit: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR";
}
export interface ReplicationChangedEvent {
  id: number;
  fields: ReplicationEntryInput;
}
export interface ReplicationConfigEntry {
  id: number;
  max_parallel_replication_tasks: number | null;
}
export interface ReplicationConfigUpdateArgs {
  max_parallel_replication_tasks?: number | null;
}
export interface ReplicationCountEligibleManualSnapshotsArgs {
  /**
   * @minItems 1
   */
  datasets: [string, ...string[]];
  naming_schema?: string[];
  name_regex?: string | null;
  transport: ReplicationCountEligibleManualSnapshotsTransportInput;
  ssh_credentials?: number | null;
}
export interface ReplicationCountEligibleManualSnapshotsResult {
  total: number;
  eligible: number;
}
export interface ReplicationCreate {
  name: string;
  direction: CloudSyncCreateDirectionInput;
  transport: ReplicationCountEligibleManualSnapshotsTransportInput;
  ssh_credentials?: number | null;
  netcat_active_side?: ("LOCAL" | "REMOTE") | null;
  netcat_active_side_listen_address?: string | null;
  netcat_active_side_port_min?: number | null;
  netcat_active_side_port_max?: number | null;
  netcat_passive_side_connect_address?: string | null;
  sudo?: boolean;
  /**
   * @minItems 1
   */
  source_datasets: [string, ...string[]];
  target_dataset: string;
  recursive: boolean;
  exclude?: string[];
  properties?: boolean;
  properties_exclude?: string[];
  properties_override?: {
    [k: string]: string;
  };
  replicate?: boolean;
  encryption?: boolean;
  encryption_inherit?: boolean | null;
  encryption_key?: string | null;
  encryption_key_format?: ("HEX" | "PASSPHRASE") | null;
  encryption_key_location?: string | null;
  periodic_snapshot_tasks?: number[];
  naming_schema?: string[];
  also_include_naming_schema?: string[];
  name_regex?: string | null;
  auto: boolean;
  schedule?: ReplicationTimeCronModel | null;
  restrict_schedule?: ReplicationTimeCronModel | null;
  only_matching_schedule?: boolean;
  allow_from_scratch?: boolean;
  readonly?: ReplicationCreateReadonlyInput;
  hold_pending_snapshots?: boolean;
  retention_policy: "SOURCE" | "CUSTOM" | "NONE";
  lifetime_value?: number | null;
  lifetime_unit?: ("HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR") | null;
  lifetimes?: ReplicationLifetimeModel[];
  compression?: ("LZ4" | "PIGZ" | "PLZIP") | null;
  speed_limit?: number | null;
  large_block?: boolean;
  embed?: boolean;
  compressed?: boolean;
  retries?: number;
  logging_level?: ("DEBUG" | "INFO" | "WARNING" | "ERROR") | null;
  enabled?: boolean;
}
export interface ReplicationEntry {
  id: number;
  name: string;
  direction: CloudSyncCreateDirection;
  transport: ReplicationCountEligibleManualSnapshotsTransport;
  ssh_credentials?: KeychainCredentialEntry | null;
  netcat_active_side?: ("LOCAL" | "REMOTE") | null;
  netcat_active_side_listen_address?: string | null;
  netcat_active_side_port_min?: number | null;
  netcat_active_side_port_max?: number | null;
  netcat_passive_side_connect_address?: string | null;
  sudo?: boolean;
  /**
   * @minItems 1
   */
  source_datasets: [string, ...string[]];
  target_dataset: string;
  recursive: boolean;
  exclude?: string[];
  properties?: boolean;
  properties_exclude?: string[];
  properties_override?: {
    [k: string]: string;
  };
  replicate?: boolean;
  encryption?: boolean;
  encryption_inherit?: boolean | null;
  encryption_key?: string | null;
  encryption_key_format?: ("HEX" | "PASSPHRASE") | null;
  encryption_key_location?: string | null;
  periodic_snapshot_tasks: PoolSnapshotTaskDBEntry[];
  naming_schema?: string[];
  also_include_naming_schema?: string[];
  name_regex?: string | null;
  auto: boolean;
  schedule?: ReplicationTimeCronModel | null;
  restrict_schedule?: ReplicationTimeCronModel | null;
  only_matching_schedule?: boolean;
  allow_from_scratch?: boolean;
  readonly?: Readonly;
  hold_pending_snapshots?: boolean;
  retention_policy: "SOURCE" | "CUSTOM" | "NONE";
  lifetime_value?: number | null;
  lifetime_unit?: ("HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR") | null;
  lifetimes?: ReplicationLifetimeModel[];
  compression?: ("LZ4" | "PIGZ" | "PLZIP") | null;
  speed_limit?: number | null;
  large_block?: boolean;
  embed?: boolean;
  compressed?: boolean;
  retries?: number;
  logging_level?: ("DEBUG" | "INFO" | "WARNING" | "ERROR") | null;
  enabled?: boolean;
  state: {
    [k: string]: unknown;
  };
  job: {
    [k: string]: unknown;
  } | null;
  has_encrypted_dataset_keys: boolean;
}
export interface ReplicationQueryResultItem {
  id?: number;
  name?: string;
  direction?: CloudSyncCreateDirection;
  transport?: ReplicationCountEligibleManualSnapshotsTransport;
  ssh_credentials?: KeychainCredentialEntry | null;
  netcat_active_side?: ("LOCAL" | "REMOTE") | null;
  netcat_active_side_listen_address?: string | null;
  netcat_active_side_port_min?: number | null;
  netcat_active_side_port_max?: number | null;
  netcat_passive_side_connect_address?: string | null;
  sudo?: boolean;
  /**
   * @minItems 1
   */
  source_datasets?: [string, ...string[]];
  target_dataset?: string;
  recursive?: boolean;
  exclude?: string[];
  properties?: boolean;
  properties_exclude?: string[];
  properties_override?: {
    [k: string]: string;
  };
  replicate?: boolean;
  encryption?: boolean;
  encryption_inherit?: boolean | null;
  encryption_key?: string | null;
  encryption_key_format?: ("HEX" | "PASSPHRASE") | null;
  encryption_key_location?: string | null;
  periodic_snapshot_tasks?: PoolSnapshotTaskDBEntry[];
  naming_schema?: string[];
  also_include_naming_schema?: string[];
  name_regex?: string | null;
  auto?: boolean;
  schedule?: ReplicationTimeCronModel | null;
  restrict_schedule?: ReplicationTimeCronModel | null;
  only_matching_schedule?: boolean;
  allow_from_scratch?: boolean;
  readonly?: Readonly;
  hold_pending_snapshots?: boolean;
  retention_policy?: "SOURCE" | "CUSTOM" | "NONE";
  lifetime_value?: number | null;
  lifetime_unit?: ("HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR") | null;
  lifetimes?: ReplicationLifetimeModel[];
  compression?: ("LZ4" | "PIGZ" | "PLZIP") | null;
  speed_limit?: number | null;
  large_block?: boolean;
  embed?: boolean;
  compressed?: boolean;
  retries?: number;
  logging_level?: ("DEBUG" | "INFO" | "WARNING" | "ERROR") | null;
  enabled?: boolean;
  state?: {
    [k: string]: unknown;
  };
  job?: {
    [k: string]: unknown;
  } | null;
  has_encrypted_dataset_keys?: boolean;
}
export interface ReplicationRemovedEvent {
  id: number;
}
export interface ReplicationRestoreOptions {
  name: string;
  target_dataset: string;
}
export interface ReplicationRunOnetimeArgs {
  direction: CloudSyncCreateDirectionInput;
  transport: ReplicationCountEligibleManualSnapshotsTransportInput;
  ssh_credentials?: number | null;
  netcat_active_side?: ("LOCAL" | "REMOTE") | null;
  netcat_active_side_listen_address?: string | null;
  netcat_active_side_port_min?: number | null;
  netcat_active_side_port_max?: number | null;
  netcat_passive_side_connect_address?: string | null;
  sudo?: boolean;
  /**
   * @minItems 1
   */
  source_datasets: [string, ...string[]];
  target_dataset: string;
  recursive: boolean;
  exclude?: string[];
  properties?: boolean;
  properties_exclude?: string[];
  properties_override?: {
    [k: string]: string;
  };
  replicate?: boolean;
  encryption?: boolean;
  encryption_inherit?: boolean | null;
  encryption_key?: string | null;
  encryption_key_format?: ("HEX" | "PASSPHRASE") | null;
  encryption_key_location?: string | null;
  periodic_snapshot_tasks?: number[];
  naming_schema?: string[];
  also_include_naming_schema?: string[];
  name_regex?: string | null;
  restrict_schedule?: ReplicationTimeCronModel | null;
  allow_from_scratch?: boolean;
  readonly?: ReplicationCreateReadonlyInput;
  hold_pending_snapshots?: boolean;
  retention_policy: "SOURCE" | "CUSTOM" | "NONE";
  lifetime_value?: number | null;
  lifetime_unit?: ("HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR") | null;
  lifetimes?: ReplicationLifetimeModel[];
  compression?: ("LZ4" | "PIGZ" | "PLZIP") | null;
  speed_limit?: number | null;
  large_block?: boolean;
  embed?: boolean;
  compressed?: boolean;
  retries?: number;
  logging_level?: ("DEBUG" | "INFO" | "WARNING" | "ERROR") | null;
  exclude_mountpoint_property?: boolean;
  only_from_scratch?: boolean;
  mount?: boolean;
}
export interface ReplicationUpdate {
  name?: string;
  direction?: CloudSyncCreateDirectionInput;
  transport?: ReplicationCountEligibleManualSnapshotsTransportInput;
  ssh_credentials?: number | null;
  netcat_active_side?: ("LOCAL" | "REMOTE") | null;
  netcat_active_side_listen_address?: string | null;
  netcat_active_side_port_min?: number | null;
  netcat_active_side_port_max?: number | null;
  netcat_passive_side_connect_address?: string | null;
  sudo?: boolean;
  /**
   * @minItems 1
   */
  source_datasets?: [string, ...string[]];
  target_dataset?: string;
  recursive?: boolean;
  exclude?: string[];
  properties?: boolean;
  properties_exclude?: string[];
  properties_override?: {
    [k: string]: string;
  };
  replicate?: boolean;
  encryption?: boolean;
  encryption_inherit?: boolean | null;
  encryption_key?: string | null;
  encryption_key_format?: ("HEX" | "PASSPHRASE") | null;
  encryption_key_location?: string | null;
  periodic_snapshot_tasks?: number[];
  naming_schema?: string[];
  also_include_naming_schema?: string[];
  name_regex?: string | null;
  auto?: boolean;
  schedule?: ReplicationTimeCronModel | null;
  restrict_schedule?: ReplicationTimeCronModel | null;
  only_matching_schedule?: boolean;
  allow_from_scratch?: boolean;
  readonly?: ReplicationCreateReadonlyInput;
  hold_pending_snapshots?: boolean;
  retention_policy?: "SOURCE" | "CUSTOM" | "NONE";
  lifetime_value?: number | null;
  lifetime_unit?: ("HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR") | null;
  lifetimes?: ReplicationLifetimeModel[];
  compression?: ("LZ4" | "PIGZ" | "PLZIP") | null;
  speed_limit?: number | null;
  large_block?: boolean;
  embed?: boolean;
  compressed?: boolean;
  retries?: number;
  logging_level?: ("DEBUG" | "INFO" | "WARNING" | "ERROR") | null;
  enabled?: boolean;
}
export interface ReportingEntry {
  id: number;
  tier0_days: number;
  tier1_days: number;
  tier1_update_interval: number;
}
export interface ReportingExporterAttributeSchema {
  _name_: string;
  title: string;
  _required_: boolean;
  [k: string]: unknown;
}
export interface ReportingExporterSchema {
  key: string;
  schema: ReportingExporterAttributeSchema[];
}
export interface ReportingExporterUpdate {
  enabled?: boolean;
  attributes?: GraphiteExporter;
  name?: string;
}
export interface ReportingExportsAddedEvent {
  id: number;
  fields: ReportingExportsEntry;
}
export interface ReportingExportsEntry {
  id: number;
  enabled: boolean;
  attributes: GraphiteExporter;
  name: string;
}
export interface ReportingExportsChangedEvent {
  id: number;
  fields: ReportingExportsEntry;
}
export interface ReportingExportsCreateArgs {
  enabled: boolean;
  attributes: GraphiteExporter;
  name: string;
}
export interface ReportingExportsQueryResultItem {
  id?: number;
  enabled?: boolean;
  attributes?: GraphiteExporter;
  name?: string;
}
export interface ReportingExportsRemovedEvent {
  id: number;
}
export interface ReportingGetDataResponse {
  name: string;
  identifier: string | null;
  data: unknown[];
  aggregations: Aggregations;
  start: number;
  end: number;
  legend: string[];
}
export interface ReportingGraphsItem {
  name: string;
  title: string;
  vertical_label: string;
  identifiers: string[] | null;
}
export interface ReportingGraphsItemQueryResultItem {
  name?: string;
  title?: string;
  vertical_label?: string;
  identifiers?: string[] | null;
}
export interface ReportingNetdataGraphsItem {
  name: string;
  title: string;
  vertical_label: string;
  identifiers: string[] | null;
}
export interface ReportingNetdataGraphsItemQueryResultItem {
  name?: string;
  title?: string;
  vertical_label?: string;
  identifiers?: string[] | null;
}
export interface ReportingQuery {
  unit?: ("HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR") | null;
  page?: number;
  aggregate?: boolean;
  start?: number | null;
  end?: number | null;
}
export interface ReportingRealtimeEventSourceArgs {
  interval?: number;
}
export interface ReportingRealtimeEventSourceEvent {
  cpu: {
    [k: string]: ReportingRealtimeEventSourceEventCPUCore;
  };
  disks: ReportingRealtimeEventSourceEventDisks;
  interfaces: {
    [k: string]: ReportingRealtimeEventSourceEventInterface;
  };
  memory: ReportingRealtimeEventSourceEventMemory;
  zfs: ReportingRealtimeEventSourceEventZFS;
  pools: {
    [k: string]: {
      [k: string]: number;
    };
  };
}
export interface ReportingRealtimeEventSourceEventCPUCore {
  usage: number;
  temp?: number | null;
}
export interface ReportingRealtimeEventSourceEventDisks {
  busy: number;
  read_bytes: number;
  write_bytes: number;
  read_ops: number;
  write_ops: number;
}
export interface ReportingRealtimeEventSourceEventInterface {
  link_state: "LINK_STATE_UP" | "LINK_STATE_DOWN";
  speed: number;
  received_bytes_rate?: number;
  sent_bytes_rate?: number;
  received_bytes?: number;
  sent_bytes?: number;
}
export interface ReportingRealtimeEventSourceEventMemory {
  arc_size: number;
  arc_free_memory: number;
  arc_available_memory: number;
  physical_memory_total: number;
  physical_memory_available: number;
}
export interface ReportingRealtimeEventSourceEventZFS {
  demand_accesses_per_second: number;
  demand_data_accesses_per_second: number;
  demand_metadata_accesses_per_second: number;
  demand_data_hits_per_second: number;
  demand_data_io_hits_per_second: number;
  demand_data_misses_per_second: number;
  demand_data_hit_percentage: number;
  demand_data_io_hit_percentage: number;
  demand_data_miss_percentage: number;
  demand_metadata_hits_per_second: number;
  demand_metadata_io_hits_per_second: number;
  demand_metadata_misses_per_second: number;
  demand_metadata_hit_percentage: number;
  demand_metadata_io_hit_percentage: number;
  demand_metadata_miss_percentage: number;
  l2arc_hits_per_second: number;
  l2arc_misses_per_second: number;
  total_l2arc_accesses_per_second: number;
  l2arc_access_hit_percentage: number;
  l2arc_miss_percentage: number;
  bytes_read_per_second_from_the_l2arc: number;
  bytes_written_per_second_to_the_l2arc: number;
}
export interface ReportingRealtimeEventSourceEvent2 {
  fields: ReportingRealtimeEventSourceEvent;
}
export interface ReportingUpdateArgs {
  tier0_days?: number;
  tier1_days?: number;
  tier1_update_interval?: number;
}
export interface RestoreOpts {
  description?: string;
  transfer_mode: "SYNC" | "COPY";
  path: string;
}
export interface RouteSystemRoutesItem {
  network: "" | string;
  netmask: "" | string;
  gateway: "" | string | null;
  interface: string | null;
  flags: unknown[];
  table_id: number;
  scope: number;
  preferred_source: string | null;
}
export interface RouteSystemRoutesItemQueryResultItem {
  network?: "" | string;
  netmask?: "" | string;
  gateway?: "" | string | null;
  interface?: string | null;
  flags?: unknown[];
  table_id?: number;
  scope?: number;
  preferred_source?: string | null;
}
export interface RsyncTaskAddedEvent {
  id: number;
  fields: RsyncTaskEntryInput;
}
export interface RsyncTaskEntryInput {
  id: number;
  path: string;
  dataset: string | null;
  relative_path: string | null;
  user: string;
  mode?: RsyncTaskCreateModeInput;
  remotehost?: string | null;
  remoteport?: number | null;
  remotemodule?: string | null;
  ssh_credentials?: KeychainCredentialEntryInput | null;
  remotepath?: string;
  direction?: RsyncTaskCreateDirectionInput;
  desc?: string;
  schedule?: RsyncTaskSchedule;
  recursive?: boolean;
  times?: boolean;
  compress?: boolean;
  archive?: boolean;
  delete?: boolean;
  quiet?: boolean;
  preserveperm?: boolean;
  preserveattr?: boolean;
  delayupdates?: boolean;
  extra?: string[];
  enabled?: boolean;
  locked: boolean;
  job: {
    [k: string]: unknown;
  } | null;
}
export interface RsyncTaskSchedule {
  minute?: string;
  hour?: string;
  dom?: string;
  month?: string;
  dow?: string;
}
export interface RsyncTaskChangedEvent {
  id: number;
  fields: RsyncTaskEntryInput;
}
export interface RsyncTaskCreate {
  path: string;
  user: string;
  mode?: RsyncTaskCreateModeInput;
  remotehost?: string | null;
  remoteport?: number | null;
  remotemodule?: string | null;
  ssh_credentials?: number | null;
  remotepath?: string;
  direction?: RsyncTaskCreateDirectionInput;
  desc?: string;
  schedule?: RsyncTaskSchedule;
  recursive?: boolean;
  times?: boolean;
  compress?: boolean;
  archive?: boolean;
  delete?: boolean;
  quiet?: boolean;
  preserveperm?: boolean;
  preserveattr?: boolean;
  delayupdates?: boolean;
  extra?: string[];
  enabled?: boolean;
  validate_rpath?: boolean;
  ssh_keyscan?: boolean;
}
export interface RsyncTaskEntry {
  id: number;
  path: string;
  user: string;
  mode?: RsyncTaskCreateMode;
  remotehost?: string | null;
  remoteport?: number | null;
  remotemodule?: string | null;
  ssh_credentials?: KeychainCredentialEntry | null;
  remotepath?: string;
  direction?: RsyncTaskCreateDirection;
  desc?: string;
  schedule?: RsyncTaskSchedule;
  recursive?: boolean;
  times?: boolean;
  compress?: boolean;
  archive?: boolean;
  delete?: boolean;
  quiet?: boolean;
  preserveperm?: boolean;
  preserveattr?: boolean;
  delayupdates?: boolean;
  extra?: string[];
  enabled?: boolean;
  locked: boolean;
  job: {
    [k: string]: unknown;
  } | null;
}
export interface RsyncTaskQueryResultItem {
  id?: number;
  path?: string;
  user?: string;
  mode?: RsyncTaskCreateMode;
  remotehost?: string | null;
  remoteport?: number | null;
  remotemodule?: string | null;
  ssh_credentials?: KeychainCredentialEntry | null;
  remotepath?: string;
  direction?: RsyncTaskCreateDirection;
  desc?: string;
  schedule?: RsyncTaskSchedule;
  recursive?: boolean;
  times?: boolean;
  compress?: boolean;
  archive?: boolean;
  delete?: boolean;
  quiet?: boolean;
  preserveperm?: boolean;
  preserveattr?: boolean;
  delayupdates?: boolean;
  extra?: string[];
  enabled?: boolean;
  locked?: boolean;
  job?: {
    [k: string]: unknown;
  } | null;
}
export interface RsyncTaskRemovedEvent {
  id: number;
}
export interface RsyncTaskUpdate {
  path?: string;
  user?: string;
  mode?: RsyncTaskCreateModeInput;
  remotehost?: string | null;
  remoteport?: number | null;
  remotemodule?: string | null;
  ssh_credentials?: number | null;
  remotepath?: string;
  direction?: RsyncTaskCreateDirectionInput;
  desc?: string;
  schedule?: RsyncTaskSchedule;
  recursive?: boolean;
  times?: boolean;
  compress?: boolean;
  archive?: boolean;
  delete?: boolean;
  quiet?: boolean;
  preserveperm?: boolean;
  preserveattr?: boolean;
  delayupdates?: boolean;
  extra?: string[];
  enabled?: boolean;
  validate_rpath?: boolean;
  ssh_keyscan?: boolean;
}
export interface SerialInfo {
  name: string;
  location: string;
  drivername: string;
  start: string;
  size: number;
  description: string;
}
export interface ServiceAddedEvent {
  id: number;
  fields: ServiceEntry;
}
export interface ServiceEntry {
  id: number;
  service: string;
  enable: boolean;
  state: string;
  pids: number[];
}
export interface ServiceChangedEvent {
  id: number;
  fields: ServiceEntry;
}
export interface ServiceOptions {
  ha_propagate?: boolean;
  silent?: boolean;
  timeout?: number | null;
}
export interface ServiceQueryResultItem {
  id?: number;
  service?: string;
  enable?: boolean;
  state?: string;
  pids?: number[];
}
export interface ServiceRemovedEvent {
  id: number;
}
export interface ServiceUpdate {
  enable: boolean;
}
export interface SetupSSHConnectionManual {
  private_key: KeychainCredentialSetupSSHConnectionKeyNew | KeychainCredentialSetupSSHConnectionKeyExisting;
  connection_name: string;
  setup_type?: "MANUAL";
  manual_setup: SetupSSHConnectionManualSetup;
}
export interface SetupSSHConnectionManualSetup {
  host: string;
  port?: number;
  username?: string;
  remote_host_key: string;
  connect_timeout?: number;
}
export interface SetupSSHConnectionSemiautomatic {
  private_key: KeychainCredentialSetupSSHConnectionKeyNew | KeychainCredentialSetupSSHConnectionKeyExisting;
  connection_name: string;
  setup_type?: "SEMI-AUTOMATIC";
  semi_automatic_setup: KeychainCredentialSetupSSHConnectionSemiAutomaticSetup;
}
export interface SharingNFSAddedEvent {
  id: number;
  fields: SharingNFSEntryInput;
}
export interface SharingNFSEntryInput {
  id: number;
  path: string;
  dataset: string | null;
  relative_path: string | null;
  aliases?: string[];
  comment?: string;
  networks?: string[];
  hosts?: string[];
  ro?: boolean;
  maproot_user?: string | null;
  maproot_group?: string | null;
  mapall_user?: string | null;
  mapall_group?: string | null;
  security?: ("SYS" | "KRB5" | "KRB5I" | "KRB5P")[];
  enabled?: boolean;
  locked: boolean | null;
  expose_snapshots?: boolean;
  tier?: TierInfo | null;
}
export interface SharingNFSChangedEvent {
  id: number;
  fields: SharingNFSEntryInput;
}
export interface SharingNFSEntry {
  id: number;
  path: string;
  aliases?: string[];
  comment?: string;
  networks?: string[];
  hosts?: string[];
  ro?: boolean;
  maproot_user?: string | null;
  maproot_group?: string | null;
  mapall_user?: string | null;
  mapall_group?: string | null;
  security?: ("SYS" | "KRB5" | "KRB5I" | "KRB5P")[];
  enabled?: boolean;
  locked: boolean | null;
  expose_snapshots?: boolean;
}
export interface SharingNFSQueryResultItem {
  id?: number;
  path?: string;
  aliases?: string[];
  comment?: string;
  networks?: string[];
  hosts?: string[];
  ro?: boolean;
  maproot_user?: string | null;
  maproot_group?: string | null;
  mapall_user?: string | null;
  mapall_group?: string | null;
  security?: ("SYS" | "KRB5" | "KRB5I" | "KRB5P")[];
  enabled?: boolean;
  locked?: boolean | null;
  expose_snapshots?: boolean;
}
export interface SharingNFSRemovedEvent {
  id: number;
}
export interface SharingSMBAddedEvent {
  id: number;
  fields: SharingSMBEntryInput;
}
export interface SharingSMBEntryInput {
  id: number;
  purpose?: SharingSMBEntryPurposeInput;
  name: string;
  path: string | "EXTERNAL";
  dataset: string | null;
  relative_path: string | null;
  enabled?: boolean;
  comment?: string;
  readonly?: boolean;
  browsable?: boolean;
  access_based_share_enumeration?: boolean;
  locked: boolean | null;
  audit?: SmbAuditConfig;
  options?:
    | (
        | LegacyOptInput
        | SharingSmbDefaultOptInput
        | SharingSmbTimeMachineOptInput
        | SharingSmbMultiprotocolOptInput
        | SharingSmbTimeLockedOptInput
        | SharingSmbPrivateDatasetOptInput
        | ExternalOptInput
        | SharingSmbVeeamRepositoryOptInput
        | FCPStorageOpt
      )
    | null;
  tier?: TierInfo | null;
}
export interface SmbAuditConfig {
  enable?: boolean;
  watch_list?: string[];
  ignore_list?: string[];
}
export interface SharingSmbDefaultOptInput {
  purpose: "DEFAULT_SHARE";
  aapl_name_mangling?: boolean;
  hostsallow?: string[];
  hostsdeny?: string[];
}
export interface SharingSmbTimeMachineOptInput {
  purpose: "TIMEMACHINE_SHARE";
  timemachine_quota?: number;
  auto_snapshot?: boolean;
  auto_dataset_creation?: boolean;
  dataset_naming_schema?: string | null;
  vuid?: string | null;
  hostsallow?: string[];
  hostsdeny?: string[];
}
export interface SharingSmbMultiprotocolOptInput {
  purpose: "MULTIPROTOCOL_SHARE";
  aapl_name_mangling?: boolean;
  hostsallow?: string[];
  hostsdeny?: string[];
}
export interface SharingSmbTimeLockedOptInput {
  purpose: "TIME_LOCKED_SHARE";
  grace_period?: number;
  aapl_name_mangling?: boolean;
  hostsallow?: string[];
  hostsdeny?: string[];
}
export interface SharingSmbPrivateDatasetOptInput {
  purpose: "PRIVATE_DATASETS_SHARE";
  dataset_naming_schema?: string | null;
  auto_quota?: number;
  aapl_name_mangling?: boolean;
  hostsallow?: string[];
  hostsdeny?: string[];
}
export interface SharingSmbVeeamRepositoryOptInput {
  purpose: "VEEAM_REPOSITORY_SHARE";
  hostsallow?: string[];
  hostsdeny?: string[];
}
export interface SharingSMBChangedEvent {
  id: number;
  fields: SharingSMBEntryInput;
}
export interface SharingSmbDefaultOptInput2 {
  purpose: "DEFAULT_SHARE";
  aapl_name_mangling?: boolean;
}
export interface SharingSMBEntry {
  id: number;
  purpose?: Purpose;
  name: string;
  path: string | "EXTERNAL";
  enabled?: boolean;
  comment?: string;
  readonly?: boolean;
  browsable?: boolean;
  access_based_share_enumeration?: boolean;
  locked: boolean | null;
  audit?: SmbAuditConfig;
  options?:
    | (
        | LegacyOpt
        | DefaultOpt
        | TimeMachineOpt
        | MultiprotocolOpt
        | TimeLockedOpt
        | PrivateDatasetOpt
        | ExternalOpt
        | VeeamRepositoryOpt
      )
    | null;
}
export interface TimeMachineOpt {
  timemachine_quota?: number;
  auto_snapshot?: boolean;
  auto_dataset_creation?: boolean;
  dataset_naming_schema?: string | null;
  vuid?: string | null;
}
export interface TimeLockedOpt {
  grace_period?: number;
  aapl_name_mangling?: boolean;
}
export interface SharingSMBGetaclArgs {
  share_name: string;
}
export interface SharingSmbMultiprotocolOptInput2 {
  purpose: "MULTIPROTOCOL_SHARE";
  aapl_name_mangling?: boolean;
}
export interface SharingSmbPrivateDatasetOptInput2 {
  purpose: "PRIVATE_DATASETS_SHARE";
  dataset_naming_schema?: string | null;
  auto_quota?: number;
  aapl_name_mangling?: boolean;
}
export interface SharingSMBQueryResultItem {
  id?: number;
  purpose?: Purpose;
  name?: string;
  path?: string | "EXTERNAL";
  enabled?: boolean;
  comment?: string;
  readonly?: boolean;
  browsable?: boolean;
  access_based_share_enumeration?: boolean;
  locked?: boolean | null;
  audit?: SmbAuditConfig;
  options?:
    | (
        | LegacyOpt
        | DefaultOpt
        | TimeMachineOpt
        | MultiprotocolOpt
        | TimeLockedOpt
        | PrivateDatasetOpt
        | ExternalOpt
        | VeeamRepositoryOpt
      )
    | null;
}
export interface SharingSMBRemovedEvent {
  id: number;
}
export interface SharingSMBSetaclArgs {
  share_name: string;
  share_acl?: SMBShareAclEntry[];
}
export interface SMBShareAclEntry {
  ae_perm: "FULL" | "CHANGE" | "READ";
  ae_type: "ALLOWED" | "DENIED";
  ae_who_sid?: string | null;
  ae_who_id?: SMBShareAclEntryWhoId | null;
  ae_who_str?: string | null;
}
export interface SMBShareAclEntryWhoId {
  id_type: "USER" | "GROUP";
  id: number;
}
export interface SharingSMBSharePrecheckArgs {
  name?: string | null;
}
export interface SharingSmbTimeLockedOptInput2 {
  purpose: "TIME_LOCKED_SHARE";
  grace_period?: number;
  aapl_name_mangling?: boolean;
}
export interface SharingSmbTimeMachineOptInput2 {
  purpose: "TIMEMACHINE_SHARE";
  timemachine_quota?: number;
  auto_snapshot?: boolean;
  auto_dataset_creation?: boolean;
  dataset_naming_schema?: string | null;
  vuid?: string | null;
}
export interface SharingSmbVeeamRepositoryOptInput2 {
  purpose: "VEEAM_REPOSITORY_SHARE";
}
export interface SMBEntry {
  id: number;
  netbiosname: string;
  netbiosalias: string[];
  workgroup: string;
  description: string;
  enable_smb1: boolean;
  unixcharset: Unixcharset;
  localmaster: boolean;
  syslog: boolean;
  aapl_extensions: boolean;
  admin_group: string | null;
  guest: string;
  filemask: string | "DEFAULT";
  dirmask: string | "DEFAULT";
  ntlmv1_auth: boolean;
  multichannel: boolean;
  encryption: SMBEntryEncryption;
  bindip: string[];
  server_sid: string | null;
  smb_options: string;
  debug: boolean;
}
export interface SMBShareAcl {
  share_name: string;
  share_acl?: SMBShareAclEntry[];
}
export interface SmbShareCreate {
  purpose?: SharingSMBEntryPurposeInput2;
  name: string;
  path: string | "EXTERNAL";
  enabled?: boolean;
  comment?: string;
  readonly?: boolean;
  browsable?: boolean;
  access_based_share_enumeration?: boolean;
  audit?: SmbAuditConfig;
  options?:
    | (
        | LegacyOptInput
        | SharingSmbDefaultOptInput2
        | SharingSmbTimeMachineOptInput2
        | SharingSmbMultiprotocolOptInput2
        | SharingSmbTimeLockedOptInput2
        | SharingSmbPrivateDatasetOptInput2
        | ExternalOptInput
        | SharingSmbVeeamRepositoryOptInput2
      )
    | null;
}
export interface SmbShareUpdate {
  purpose?: SharingSMBEntryPurposeInput2;
  name?: string;
  path?: string | "EXTERNAL";
  enabled?: boolean;
  comment?: string;
  readonly?: boolean;
  browsable?: boolean;
  access_based_share_enumeration?: boolean;
  audit?: SmbAuditConfig;
  options?:
    | (
        | LegacyOptInput
        | SharingSmbDefaultOptInput2
        | SharingSmbTimeMachineOptInput2
        | SharingSmbMultiprotocolOptInput2
        | SharingSmbTimeLockedOptInput2
        | SharingSmbPrivateDatasetOptInput2
        | ExternalOptInput
        | SharingSmbVeeamRepositoryOptInput2
      )
    | null;
}
export interface SMBUpdateArgs {
  netbiosname?: string;
  netbiosalias?: string[];
  workgroup?: string;
  description?: string;
  enable_smb1?: boolean;
  unixcharset?: Unixcharset;
  localmaster?: boolean;
  syslog?: boolean;
  aapl_extensions?: boolean;
  admin_group?: string | null;
  guest?: string;
  filemask?: string | "DEFAULT";
  dirmask?: string | "DEFAULT";
  ntlmv1_auth?: boolean;
  multichannel?: boolean;
  encryption?: SMBEntryEncryptionInput;
  bindip?: string[];
  server_sid?: string | null;
  smb_options?: string;
  debug?: boolean;
}
export interface SNMPEntry {
  location: string;
  contact: string;
  traps: boolean;
  v3: boolean;
  community?: string;
  v3_username: string;
  v3_authtype: "" | "MD5" | "SHA";
  v3_password: string;
  v3_privproto: (null | "AES" | "DES") | null;
  v3_privpassphrase?: string | null;
  loglevel: number;
  options: string;
  zilstat: boolean;
  id: number;
}
export interface SNMPUpdateArgs {
  location?: string;
  contact?: string;
  traps?: boolean;
  v3?: boolean;
  community?: string;
  v3_username?: string;
  v3_authtype?: "" | "MD5" | "SHA";
  v3_password?: string;
  v3_privproto?: (null | "AES" | "DES") | null;
  v3_privpassphrase?: string | null;
  loglevel?: number;
  options?: string;
  zilstat?: boolean;
}
export interface SSHCredentialsEntry {
  id: number;
  name: string;
  type: "SSH_CREDENTIALS";
  attributes: SSHCredentials;
}
export interface SSHEntry {
  id: number;
  bindiface: string[];
  tcpport: number;
  password_login_groups: string[];
  passwordauth: boolean;
  kerberosauth: boolean;
  tcpfwd: boolean;
  compression: boolean;
  sftp_log_level: "" | "QUIET" | "FATAL" | "ERROR" | "INFO" | "VERBOSE" | "DEBUG" | "DEBUG2" | "DEBUG3";
  sftp_log_facility:
    | ""
    | "DAEMON"
    | "USER"
    | "AUTH"
    | "LOCAL0"
    | "LOCAL1"
    | "LOCAL2"
    | "LOCAL3"
    | "LOCAL4"
    | "LOCAL5"
    | "LOCAL6"
    | "LOCAL7";
  weak_ciphers: ("AES128-CBC" | "NONE")[];
  options: string;
  privatekey: string;
  host_dsa_key: string | null;
  host_dsa_key_pub: string | null;
  host_dsa_key_cert_pub: string | null;
  host_ecdsa_key: string | null;
  host_ecdsa_key_pub: string | null;
  host_ecdsa_key_cert_pub: string | null;
  host_ed25519_key: string | null;
  host_ed25519_key_pub: string | null;
  host_ed25519_key_cert_pub: string | null;
  host_key: string | null;
  host_key_pub: string | null;
  host_rsa_key: string | null;
  host_rsa_key_pub: string | null;
  host_rsa_key_cert_pub: string | null;
}
export interface SSHKeyPairEntry {
  id: number;
  name: string;
  type: "SSH_KEY_PAIR";
  attributes: SSHKeyPair;
}
export interface SSHUpdate {
  bindiface?: string[];
  tcpport?: number;
  password_login_groups?: string[];
  passwordauth?: boolean;
  kerberosauth?: boolean;
  tcpfwd?: boolean;
  compression?: boolean;
  sftp_log_level?: "" | "QUIET" | "FATAL" | "ERROR" | "INFO" | "VERBOSE" | "DEBUG" | "DEBUG2" | "DEBUG3";
  sftp_log_facility?:
    | ""
    | "DAEMON"
    | "USER"
    | "AUTH"
    | "LOCAL0"
    | "LOCAL1"
    | "LOCAL2"
    | "LOCAL3"
    | "LOCAL4"
    | "LOCAL5"
    | "LOCAL6"
    | "LOCAL7";
  weak_ciphers?: ("AES128-CBC" | "NONE")[];
  options?: string;
}
export interface StaticRouteAddedEvent {
  id: number;
  fields: StaticRouteEntry;
}
export interface StaticRouteEntry {
  destination: string;
  gateway: string;
  description?: string;
  id: number;
}
export interface StaticRouteChangedEvent {
  id: number;
  fields: StaticRouteEntry;
}
export interface StaticRouteCreate {
  destination: string;
  gateway: string;
  description?: string;
}
export interface StaticRouteQueryResultItem {
  destination?: string;
  gateway?: string;
  description?: string;
  id?: number;
}
export interface StaticRouteRemovedEvent {
  id: number;
}
export interface StaticRouteUpdate {
  destination?: string;
  gateway?: string;
  description?: string;
}
export interface StatusResult {
  description: string;
  status: Status;
}
export interface SupportAttachTicketArgs {
  ticket: number;
  filename: string;
  token?: string;
}
export interface SupportEntry {
  id: number;
  enabled: boolean | null;
  name: string;
  title: string;
  email: string;
  phone: string;
  secondary_name: string;
  secondary_title: string;
  secondary_email: string;
  secondary_phone: string;
}
export interface SupportNewTicketCommunity {
  title: string;
  body: string;
  attach_debug?: boolean;
  token: string;
  type: SupportNewTicketCommunityTypeInput;
  cc?: string[];
}
export interface SupportNewTicketEnterprise {
  title: string;
  body: string;
  category: string;
  attach_debug?: boolean;
  criticality: string;
  environment: string;
  phone: string;
  name: string;
  email: string;
  cc?: string[];
}
export interface SupportNewTicketResult {
  ticket: number | null;
  url: string | null;
  has_debug: boolean;
}
export interface SupportSimilarIssue {
  url?: string;
  summary?: string;
  [k: string]: unknown;
}
export interface SupportUpdate {
  id?: number;
  enabled?: boolean | null;
  name?: string;
  title?: string;
  email?: string;
  phone?: string;
  secondary_name?: string;
  secondary_title?: string;
  secondary_email?: string;
  secondary_phone?: string;
}
export interface SysInfo {
  platform: string;
  version: string;
  codename: string;
  license: {
    [k: string]: unknown;
  } | null;
  system_serial: string;
  hostname: string;
  uptime_seconds: number;
  datetime: {$date: number};
  remote_info: RemoteInfo | null;
}
export interface SyslogServer {
  host: string;
  transport?: SyslogServerTransport;
  tls_certificate?: number | null;
}
export interface SyslogServerInput {
  host: string;
  transport?: SyslogServerTransportInput;
  tls_certificate?: number | null;
}
export interface SystemAdvancedEntry {
  id: number;
  advancedmode: boolean;
  autotune: boolean;
  kdump_enabled: boolean;
  boot_scrub: number;
  consolemenu: boolean;
  consolemsg: boolean;
  debugkernel: boolean;
  fqdn_syslog: boolean;
  motd: string;
  login_banner: string;
  powerdaemon: boolean;
  serialconsole: boolean;
  serialport: string;
  anonstats_token: string;
  serialspeed: Serialspeed;
  overprovision: number | null;
  traceback: boolean;
  uploadcrash: boolean;
  anonstats: boolean;
  sed_user: "USER" | "MASTER";
  sysloglevel: Sysloglevel;
  /**
   * @maxItems 2
   */
  syslogservers?: [] | [SyslogServer] | [SyslogServer, SyslogServer];
  syslog_audit?: boolean;
  isolated_gpu_pci_ids: string[];
  kernel_extra_options: string;
}
export interface SystemAdvancedUpdate {
  advancedmode?: boolean;
  autotune?: boolean;
  kdump_enabled?: boolean;
  boot_scrub?: number;
  consolemenu?: boolean;
  consolemsg?: boolean;
  debugkernel?: boolean;
  fqdn_syslog?: boolean;
  motd?: string;
  login_banner?: string;
  powerdaemon?: boolean;
  serialconsole?: boolean;
  serialport?: string;
  serialspeed?: Serialspeed;
  overprovision?: number | null;
  traceback?: boolean;
  uploadcrash?: boolean;
  anonstats?: boolean;
  sed_user?: "USER" | "MASTER";
  sysloglevel?: Sysloglevel;
  /**
   * @maxItems 2
   */
  syslogservers?: [] | [SyslogServerInput] | [SyslogServerInput, SyslogServerInput];
  syslog_audit?: boolean;
  kernel_extra_options?: string;
  sed_passwd?: string;
}
export interface SystemDatasetEntry {
  id: number;
  pool: string;
  pool_set: boolean;
  uuid: string;
  basename: string;
  path: string | null;
}
export interface SystemDatasetUpdate {
  pool?: string | null;
  pool_exclude?: string | null;
}
export interface SystemGeneralEntry {
  id: number;
  ui_certificate: {
    [k: string]: unknown;
  } | null;
  ui_httpsport: number;
  ui_httpsredirect: boolean;
  ui_httpsprotocols: ("TLSv1" | "TLSv1.1" | "TLSv1.2" | "TLSv1.3")[];
  ui_port: number;
  /**
   * @minItems 1
   */
  ui_address: [string, ...string[]];
  /**
   * @minItems 1
   */
  ui_v6address: [string, ...string[]];
  ui_allowlist: string[];
  ui_consolemsg: boolean;
  ui_x_frame_options: "SAMEORIGIN" | "DENY" | "ALLOW_ALL";
  kbdmap: string;
  timezone: string;
  usage_collection: boolean | null;
  wizardshown: boolean;
  usage_collection_is_set: boolean;
  ds_auth: boolean;
}
export interface SystemGeneralUpdateArgs {
  ui_certificate?: number | null;
  ui_httpsport?: number;
  ui_httpsredirect?: boolean;
  ui_httpsprotocols?: ("TLSv1" | "TLSv1.1" | "TLSv1.2" | "TLSv1.3")[];
  ui_port?: number;
  /**
   * @minItems 1
   */
  ui_address?: [string, ...string[]];
  /**
   * @minItems 1
   */
  ui_v6address?: [string, ...string[]];
  ui_allowlist?: string[];
  ui_consolemsg?: boolean;
  ui_x_frame_options?: "SAMEORIGIN" | "DENY" | "ALLOW_ALL";
  kbdmap?: string;
  timezone?: string;
  usage_collection?: boolean | null;
  ds_auth?: boolean;
  ui_restart_delay?: number | null;
  rollback_timeout?: number | null;
}
export interface SystemInfoResult {
  version: string;
  buildtime: {$date: number};
  hostname: string;
  physmem: number;
  model: string;
  cores: number;
  physical_cores: number;
  loadavg: unknown[];
  uptime: string;
  uptime_seconds: number;
  system_serial: string | null;
  system_product: string | null;
  system_product_version: string | null;
  license: {
    [k: string]: unknown;
  } | null;
  boottime: {$date: number};
  datetime: {$date: number};
  timezone: string;
  system_manufacturer: string | null;
  ecc_memory: boolean;
}
export interface SystemRebootAddedEvent {
  fields: SystemRebootAddedEventFields;
}
export interface SystemRebootAddedEventFields {
  reason: string;
}
export interface SystemRebootInfoChangedEvent {
  id: null;
  fields: RebootInfo;
}
export interface SystemRebootOptions {
  delay?: number | null;
}
export interface SystemSecurityEntry {
  id: number;
  enable_fips: boolean;
  enable_gpos_stig: boolean;
  min_password_age?: number | null;
  max_password_age?: number | null;
  password_complexity_ruleset?: ("UPPER" | "LOWER" | "NUMBER" | "SPECIAL")[] | null;
  min_password_length?: number | null;
  password_history_length?: number | null;
}
export interface SystemSecurityUpdateArgs {
  enable_fips?: boolean;
  enable_gpos_stig?: boolean;
  min_password_age?: number | null;
  max_password_age?: number | null;
  password_complexity_ruleset?: ("UPPER" | "LOWER" | "NUMBER" | "SPECIAL")[] | null;
  min_password_length?: number | null;
  password_history_length?: number | null;
}
export interface SystemShutdownOptions {
  delay?: number | null;
}
export interface TruecommandConfigChangedEvent {
  fields: TruecommandConfigChangedEventFields;
}
export interface TruecommandConfigChangedEventFields {
  id: number;
  status: TruecommandConfigChangedEventFieldsStatusInput;
  status_reason:
    | "Truecommand service is connected."
    | "Pending Confirmation From iX Portal for Truecommand API Key."
    | "Truecommand service is disabled."
    | "Truecommand API Key Disabled by iX Portal."
    | "Waiting for connection from Truecommand."
    | "Truecommand service is disabled on standby controller";
  remote_url: string | null;
  remote_ip_address: string | null;
  enabled: boolean;
}
export interface TruecommandEntry {
  id: number;
  api_key: string | null;
  status: TruecommandConfigChangedEventFieldsStatus;
  status_reason:
    | "Truecommand service is connected."
    | "Pending Confirmation From iX Portal for Truecommand API Key."
    | "Truecommand service is disabled."
    | "Truecommand API Key Disabled by iX Portal."
    | "Waiting for connection from Truecommand.";
  remote_url: string | null;
  remote_ip_address: string | null;
  enabled: boolean;
}
export interface TruecommandUpdateArgs {
  enabled?: boolean;
  api_key?: string | null;
}
export interface TrueNASConnectConfigChangedEvent {
  fields: TrueNASConnectEntryInput;
}
export interface TrueNASConnectEntryInput {
  id: number;
  enabled: boolean;
  registration_details: {
    [k: string]: unknown;
  };
  status: string;
  status_reason: string;
  certificate: number | null;
  account_service_base_url: string;
  leca_service_base_url: string;
  tnc_base_url: string;
  heartbeat_url: string;
  tier: ("FOUNDATION" | "PLUS" | "BUSINESS") | null;
  last_heartbeat_failure_datetime: string | null;
}
export interface TrueNASConnectEntry {
  id: number;
  enabled: boolean;
  registration_details: {
    [k: string]: unknown;
  };
  ips: string[];
  interfaces: string[];
  interfaces_ips: string[];
  use_all_interfaces: boolean;
  status: string;
  status_reason: string;
  certificate: number | null;
  account_service_base_url: string;
  leca_service_base_url: string;
  tnc_base_url: string;
  heartbeat_url: string;
}
export interface TrueNASConnectUpdateArgs {
  enabled?: boolean;
  ips?: string[];
  interfaces?: string[];
  use_all_interfaces?: boolean;
}
export interface TunableAddedEvent {
  id: number;
  fields: TunableEntryInput;
}
export interface TunableEntryInput {
  type?: TunableCreateTypeInput;
  var: string;
  value: string;
  comment?: string;
  enabled?: boolean;
  id: number;
  orig_value: string;
}
export interface TunableChangedEvent {
  id: number;
  fields: TunableEntryInput;
}
export interface TunableCreate {
  type?: TunableCreateTypeInput;
  var: string;
  value: string;
  comment?: string;
  enabled?: boolean;
  update_initramfs?: boolean;
}
export interface TunableEntry {
  type?: TunableCreateType;
  var: string;
  value: string;
  comment?: string;
  enabled?: boolean;
  update_initramfs?: boolean;
  id: number;
  orig_value: string;
}
export interface TunableQueryResultItem {
  type?: TunableCreateType;
  var?: string;
  value?: string;
  comment?: string;
  enabled?: boolean;
  update_initramfs?: boolean;
  id?: number;
  orig_value?: string;
}
export interface TunableRemovedEvent {
  id: number;
}
export interface TunableTunableTypeChoices {
  SYSCTL: "SYSCTL";
  UDEV: "UDEV";
  ZFS: "ZFS";
}
export interface TunableUpdate {
  value?: string;
  comment?: string;
  enabled?: boolean;
  update_initramfs?: boolean;
}
export interface TwoFactorAuthEntry {
  enabled: boolean;
  services: TwoFactorAuthServices;
  window: number;
  id: number;
}
export interface TwoFactorAuthServices {
  ssh?: boolean;
}
export interface TwoFactorAuthUpdate {
  enabled?: boolean;
  services?: TwoFactorAuthServices;
  window?: number;
}
export interface TwofactorOptions {
  otp_digits?: number;
  interval?: number;
}
export interface UpdateAvailableVersion {
  train: string;
  version: UpdateStatusNewVersion;
}
export interface UpdateStatusNewVersion {
  version: string;
  manifest: {
    [k: string]: unknown;
  };
  release_notes: string | null;
  release_notes_url: string;
}
export interface UpdateDownloadProgress {
  percent: number;
  description: string;
  version: string;
}
export interface UpdateEntry {
  id: number;
  autocheck: boolean;
  profile: string;
}
export interface UpdateFileOptions {
  resume?: boolean;
  destination?: string | null;
}
export interface UpdateManualOptions {
  dataset_name?: string | null;
  resume?: boolean;
  cleanup?: boolean;
}
export interface UpdateProfileChoice {
  name: string;
  footnote: string;
  description: string;
  available: boolean;
}
export interface UpdateRunAttrs {
  dataset_name?: string | null;
  resume?: boolean;
  train?: string | null;
  version?: string | null;
  reboot?: boolean;
}
export interface UpdateStatus {
  code: Code;
  status: UpdateStatusStatus | null;
  error: UpdateStatusError | null;
  update_download_progress: UpdateDownloadProgress | null;
}
export interface UpdateStatusStatus {
  current_version: UpdateStatusCurrentVersion;
  new_version: UpdateStatusNewVersion | null;
}
export interface UpdateStatusCurrentVersion {
  train: string;
  profile: string;
  matches_profile: boolean;
}
export interface UpdateStatusError {
  errname: string;
  reason: string;
}
export interface UpdateStatusChangedEvent {
  status: UpdateStatus;
}
export interface UpdateUpdate {
  autocheck?: boolean;
  profile?: string;
}
export interface UpgradeOptions {
  app_version?: string;
  values?: {
    [k: string]: unknown;
  };
  snapshot_hostpaths?: boolean;
}
export interface UpgradeSummaryOptions {
  app_version?: string;
}
export interface UPSEntry {
  powerdown: boolean;
  rmonitor: boolean;
  id: number;
  nocommwarntime: number | null;
  remoteport: number;
  shutdowntimer: number;
  hostsync: number;
  description: string;
  driver: string;
  extrausers: string;
  identifier: string;
  mode: UPSEntryMode;
  monpwd: string;
  monuser: string;
  options: string;
  optionsupsd: string;
  port: string;
  remotehost: string;
  shutdown: Shutdown;
  shutdowncmd: string | null;
  complete_identifier: string;
}
export interface UPSUpdateArgs {
  powerdown?: boolean;
  rmonitor?: boolean;
  nocommwarntime?: number | null;
  remoteport?: number;
  shutdowntimer?: number;
  hostsync?: number;
  description?: string;
  driver?: string;
  extrausers?: string;
  identifier?: string;
  mode?: UPSEntryModeInput;
  monpwd?: string;
  monuser?: string;
  options?: string;
  optionsupsd?: string;
  port?: string;
  remotehost?: string;
  shutdown?: Shutdown;
  shutdowncmd?: string | null;
}
export interface USBAttributes {
  vendor_id: string;
  product_id: string;
}
export interface USBCapability {
  product: string | null;
  product_id: string | null;
  vendor: string | null;
  vendor_id: string | null;
  bus: string | null;
  device: string | null;
}
export interface USBPassthroughDevice {
  capability: USBCapability;
  available: boolean;
  error: string | null;
}
export interface UsedKeychainCredential {
  title: string;
  unbind_method: "delete" | "disable";
}
export interface UserAddedEvent {
  id: number;
  fields: UserEntryInput;
}
export interface UserEntryInput {
  id: number;
  uid: number;
  username: string;
  unixhash: string | null;
  smbhash: string | null;
  home?: string;
  shell?: string;
  full_name: string;
  builtin: boolean;
  smb?: boolean;
  webshare?: boolean;
  userns_idmap?: ("DIRECT" | null) | number;
  group: {
    [k: string]: unknown;
  };
  groups?: number[];
  password_disabled?: boolean;
  ssh_password_enabled?: boolean;
  sshpubkey?: string | null;
  locked?: boolean;
  sudo_commands?: string[];
  sudo_commands_nopasswd?: string[];
  email?: string | null;
  local: boolean;
  immutable: boolean;
  twofactor_auth_configured: boolean;
  sid: string | null;
  last_password_change: {$date: number} | null;
  password_age: number | null;
  password_history: unknown[] | null;
  password_change_required: boolean;
  roles: string[];
  api_keys: number[];
}
export interface UserChangedEvent {
  id: number;
  fields: UserEntryInput;
}
export interface UserCreate {
  uid?: number | null;
  username: string;
  home?: string;
  shell?: string;
  full_name: string;
  smb?: boolean;
  userns_idmap?: ("DIRECT" | null) | number;
  group?: number | null;
  groups?: number[];
  password_disabled?: boolean;
  ssh_password_enabled?: boolean;
  sshpubkey?: string | null;
  locked?: boolean;
  sudo_commands?: string[];
  sudo_commands_nopasswd?: string[];
  email?: string | null;
  group_create?: boolean;
  home_create?: boolean;
  home_mode?: string;
  password?: string | null;
  random_password?: boolean;
}
export interface UserCreateUpdateResult {
  id: number;
  uid: number;
  username: string;
  unixhash: string | null;
  smbhash: string | null;
  home?: string;
  shell?: string;
  full_name: string;
  builtin: boolean;
  smb?: boolean;
  userns_idmap?: ("DIRECT" | null) | number;
  group: {
    [k: string]: unknown;
  };
  groups?: number[];
  password_disabled?: boolean;
  ssh_password_enabled?: boolean;
  sshpubkey?: string | null;
  locked?: boolean;
  sudo_commands?: string[];
  sudo_commands_nopasswd?: string[];
  email?: string | null;
  local: boolean;
  immutable: boolean;
  twofactor_auth_configured: boolean;
  sid: string | null;
  last_password_change: {$date: number} | null;
  password_age: number | null;
  password_history: unknown[] | null;
  password_change_required: boolean;
  roles: string[];
  api_keys: number[];
  password: string | null;
}
export interface UserDeleteOptions {
  delete_group?: boolean;
}
export interface UserEntry {
  id: number;
  uid: number;
  username: string;
  unixhash: string | null;
  smbhash: string | null;
  home?: string;
  shell?: string;
  full_name: string;
  builtin: boolean;
  smb?: boolean;
  userns_idmap?: ("DIRECT" | null) | number;
  group: {
    [k: string]: unknown;
  };
  groups?: number[];
  password_disabled?: boolean;
  ssh_password_enabled?: boolean;
  sshpubkey?: string | null;
  locked?: boolean;
  sudo_commands?: string[];
  sudo_commands_nopasswd?: string[];
  email?: string | null;
  local: boolean;
  immutable: boolean;
  twofactor_auth_configured: boolean;
  sid: string | null;
  last_password_change: {$date: number} | null;
  password_age: number | null;
  password_history: unknown[] | null;
  password_change_required: boolean;
  roles: string[];
  api_keys: number[];
}
export interface UserGetUserObj {
  pw_name: string;
  pw_gecos: string;
  pw_dir: string;
  pw_shell: string;
  pw_uid: number;
  pw_gid: number;
  grouplist: number[] | null;
  sid: string | null;
  source: AuthMeSource;
  local: boolean;
}
export interface UserGetUserObjArgs {
  username?: string | null;
  uid?: number | null;
  get_groups?: boolean;
  sid_info?: boolean;
}
export interface UserQueryResultItem {
  id?: number;
  uid?: number;
  username?: string;
  unixhash?: string | null;
  smbhash?: string | null;
  home?: string;
  shell?: string;
  full_name?: string;
  builtin?: boolean;
  smb?: boolean;
  userns_idmap?: ("DIRECT" | null) | number;
  group?: {
    [k: string]: unknown;
  };
  groups?: number[];
  password_disabled?: boolean;
  ssh_password_enabled?: boolean;
  sshpubkey?: string | null;
  locked?: boolean;
  sudo_commands?: string[];
  sudo_commands_nopasswd?: string[];
  email?: string | null;
  local?: boolean;
  immutable?: boolean;
  twofactor_auth_configured?: boolean;
  sid?: string | null;
  last_password_change?: {$date: number} | null;
  password_age?: number | null;
  password_history?: unknown[] | null;
  password_change_required?: boolean;
  roles?: string[];
  api_keys?: number[];
}
export interface UserRemovedEvent {
  id: number;
}
export interface UserRenew2FaSecretResult {
  id: number;
  uid: number;
  username: string;
  unixhash: string | null;
  smbhash: string | null;
  home?: string;
  shell?: string;
  full_name: string;
  builtin: boolean;
  smb?: boolean;
  userns_idmap?: ("DIRECT" | null) | number;
  group: {
    [k: string]: unknown;
  };
  groups?: number[];
  password_disabled?: boolean;
  ssh_password_enabled?: boolean;
  sshpubkey?: string | null;
  locked?: boolean;
  sudo_commands?: string[];
  sudo_commands_nopasswd?: string[];
  email?: string | null;
  local: boolean;
  immutable: boolean;
  twofactor_auth_configured: boolean;
  sid: string | null;
  last_password_change: {$date: number} | null;
  password_age: number | null;
  password_history: unknown[] | null;
  password_change_required: boolean;
  roles: string[];
  api_keys: number[];
  twofactor_config: UserTwofactorConfigEntry;
}
export interface UserTwofactorConfigEntry {
  provisioning_uri: string | null;
  secret_configured: boolean;
  interval: number;
  otp_digits: number;
}
export interface UserSetPasswordArgs {
  username: string;
  old_password?: string | null;
  new_password: string;
}
export interface UserSetupLocalAdministratorEC2Options {
  instance_id: string;
}
export interface UserSetupLocalAdministratorOptions {
  ec2?: UserSetupLocalAdministratorEC2Options | null;
}
export interface UserUpdate {
  username?: string;
  home?: string;
  shell?: string;
  full_name?: string;
  smb?: boolean;
  userns_idmap?: ("DIRECT" | null) | number;
  group?: number | null;
  groups?: number[];
  password_disabled?: boolean;
  ssh_password_enabled?: boolean;
  sshpubkey?: string | null;
  locked?: boolean;
  sudo_commands?: string[];
  sudo_commands_nopasswd?: string[];
  email?: string | null;
  home_create?: boolean;
  home_mode?: string;
  password?: string | null;
  random_password?: boolean;
}
export interface UserWebUiLoginDisabledAddedEvent {
  id: null;
  fields: UserWebUiLoginDisabledAddedEventFields;
}
export interface UserWebUiLoginDisabledAddedEventFields {
  usernames: string[];
}
export interface VMAddedEvent {
  id: number;
  fields: VMEntryInput;
}
export interface VMEntryInput {
  command_line_args?: string;
  cpu_mode?: "CUSTOM" | "HOST-MODEL" | "HOST-PASSTHROUGH";
  cpu_model?: string | null;
  name: string;
  description?: string;
  vcpus?: number;
  cores?: number;
  threads?: number;
  cpuset?: string | null;
  nodeset?: string | null;
  enable_cpu_topology_extension?: boolean;
  pin_vcpus?: boolean;
  suspend_on_snapshot?: boolean;
  trusted_platform_module?: boolean;
  memory: number;
  min_memory?: number | null;
  hyperv_enlightenments?: boolean;
  bootloader?: Bootloader;
  bootloader_ovmf?: string;
  autostart?: boolean;
  hide_from_msr?: boolean;
  ensure_display_device?: boolean;
  time?: Time;
  shutdown_timeout?: number;
  arch_type?: string | null;
  machine_type?: string | null;
  uuid: string;
  devices: VMDeviceEntryInput[];
  display_available: boolean;
  id: number;
  status: VMStatusInput;
  enable_secure_boot?: boolean;
}
export interface VMDeviceEntryInput {
  id: number;
  attributes:
    | VMCDROMDevice
    | VMDisplayDevice
    | VMISCSIDiskDevice
    | VmDeviceVMNICDeviceInput
    | VMPCIDevice
    | VMRAWDeviceInput
    | VMDiskDeviceInput
    | VMUSBDevice;
  vm: number;
  order: number;
}
export interface VMCDROMDevice {
  dtype: "CDROM";
  path: string;
}
export interface VMDisplayDevice {
  dtype: "DISPLAY";
  resolution?: Resolution;
  port?: number | null;
  web_port?: number | null;
  bind?: string;
  wait?: boolean;
  password?: string | null;
  web?: boolean;
  type?: "SPICE" | "VNC";
}
export interface VMISCSIDiskDevice {
  dtype: "ISCSI_DISK";
  portal_address: "" | string;
  /**
   * @minItems 1
   */
  targets: [VMISCSIDiskTarget, ...VMISCSIDiskTarget[]];
  initiator_iqn: string;
  controller_slot?: number;
}
export interface VMISCSIDiskTarget {
  iqn: string;
  /**
   * @minItems 1
   */
  luns?: [number, ...number[]];
}
export interface VmDeviceVMNICDeviceInput {
  dtype: "NIC";
  trust_guest_rx_filters?: boolean;
  type?: "E1000" | "VIRTIO";
  nic_attach?: string | null;
  mac?: string | null;
  pci_address?: VMNICPciAddress | null;
}
export interface VMNICPciAddress {
  bus: number;
  slot: number;
  function?: number;
  domain?: number;
}
export interface VMPCIDevice {
  dtype: "PCI";
  pptdev: string;
}
export interface VMRAWDeviceInput {
  dtype: "RAW";
  path: string;
  type?: VMDiskDeviceTypeInput;
  exists?: boolean;
  boot?: boolean;
  size?: number | null;
  logical_sectorsize?: (null | 512 | 4096) | null;
  physical_sectorsize?: (null | 512 | 4096) | null;
  iotype?: Iotype;
  serial?: string | null;
}
export interface VMDiskDeviceInput {
  dtype: "DISK";
  path?: string | null;
  type?: VMDiskDeviceTypeInput;
  create_zvol?: boolean;
  zvol_name?: string | null;
  zvol_volsize?: number | null;
  logical_sectorsize?: (null | 512 | 4096) | null;
  physical_sectorsize?: (null | 512 | 4096) | null;
  iotype?: Iotype;
  serial?: string | null;
}
export interface VMUSBDevice {
  dtype: "USB";
  usb?: USBAttributes | null;
  controller_type?:
    "piix3-uhci" | "piix4-uhci" | "ehci" | "ich9-ehci1" | "vt82c686b-uhci" | "pci-ohci" | "nec-xhci" | "qemu-xhci";
  device?: string | null;
}
export interface VMStatusInput {
  state: string;
  pid: number | null;
  domain_state: string | null;
}
export interface VMBootloaderOptionsResult {
  UEFI?: "UEFI";
  UEFI_CSM?: "Legacy BIOS";
}
export interface VMChangedEvent {
  id: number;
  fields: VMEntryInput;
}
export interface VMCreateArgs {
  command_line_args?: string;
  cpu_mode?: "CUSTOM" | "HOST-MODEL" | "HOST-PASSTHROUGH";
  cpu_model?: string | null;
  name: string;
  description?: string;
  vcpus?: number;
  cores?: number;
  threads?: number;
  cpuset?: string | null;
  nodeset?: string | null;
  enable_cpu_topology_extension?: boolean;
  pin_vcpus?: boolean;
  suspend_on_snapshot?: boolean;
  trusted_platform_module?: boolean;
  memory: number;
  min_memory?: number | null;
  hyperv_enlightenments?: boolean;
  bootloader?: Bootloader;
  bootloader_ovmf?: string | null;
  autostart?: boolean;
  hide_from_msr?: boolean;
  ensure_display_device?: boolean;
  time?: Time;
  shutdown_timeout?: number;
  arch_type?: string | null;
  machine_type?: string | null;
  uuid?: string | null;
  enable_secure_boot?: boolean;
}
export interface VMDeleteOptions {
  zvols?: boolean;
  force?: boolean;
}
export interface VMDeviceAddedEvent {
  id: number;
  fields: VMDeviceEntryInput;
}
export interface VMDeviceCapability {
  class: string | null;
  domain: string | null;
  bus: string | null;
  slot: string | null;
  function: string | null;
  product: string | null;
  vendor: string | null;
}
export interface VMDeviceChangedEvent {
  id: number;
  fields: VMDeviceEntryInput;
}
export interface VMDeviceConvertArgs {
  source: string;
  destination: string;
}
export interface VMDeviceCreateArgs {
  attributes:
    | VMCDROMDevice
    | VMDisplayDevice
    | VmVMNICDeviceInput
    | VMPCIDevice
    | VMRAWDeviceInput
    | VMDiskDeviceInput
    | VMUSBDevice;
  vm: number;
  order?: number | null;
}
export interface VmVMNICDeviceInput {
  dtype: "NIC";
  trust_guest_rx_filters?: boolean;
  type?: "E1000" | "VIRTIO";
  nic_attach?: string | null;
  mac?: string | null;
}
export interface VMDeviceDeleteOptions {
  force?: boolean;
  raw_file?: boolean;
  zvol?: boolean;
}
export interface VMDeviceEntry {
  id: number;
  attributes: VMCDROMDevice | VMDisplayDevice | VMNICDevice | VMPCIDevice | VMRAWDevice | VMDiskDevice | VMUSBDevice;
  vm: number;
  order: number;
}
export interface VMNICDevice {
  dtype: "NIC";
  trust_guest_rx_filters?: boolean;
  type?: "E1000" | "VIRTIO";
  nic_attach?: string | null;
  mac?: string | null;
}
export interface VMRAWDevice {
  dtype: "RAW";
  path: string;
  type?: VMDiskDeviceType;
  exists?: boolean;
  boot?: boolean;
  size?: number | null;
  logical_sectorsize?: (null | 512 | 4096) | null;
  physical_sectorsize?: (null | 512 | 4096) | null;
  iotype?: Iotype;
  serial?: string | null;
}
export interface VMDiskDevice {
  dtype: "DISK";
  path?: string | null;
  type?: VMDiskDeviceType;
  create_zvol?: boolean;
  zvol_name?: string | null;
  zvol_volsize?: number | null;
  logical_sectorsize?: (null | 512 | 4096) | null;
  physical_sectorsize?: (null | 512 | 4096) | null;
  iotype?: Iotype;
  serial?: string | null;
}
export interface VMDeviceIOMMUGroup {
  number: number;
  addresses: VMDeviceIOMMUGroupAddress[];
}
export interface VMDeviceIOMMUGroupAddress {
  domain: string;
  bus: string;
  slot: string;
  function: string;
}
export interface VMDeviceIotypeChoicesResult {
  NATIVE?: string;
  THREADS?: string;
  IO_URING?: string;
}
export interface VMDevicePassthroughDevice {
  capability: VMDeviceCapability;
  controller_type: string | null;
  iommu_group?: VMDeviceIOMMUGroup | null;
  available: boolean;
  drivers: string[];
  error: string | null;
  reset_mechanism_defined: boolean;
  description: string;
  critical: boolean;
  device_path: string | null;
}
export interface VMDeviceQueryResultItem {
  id?: number;
  attributes?: VMCDROMDevice | VMDisplayDevice | VMNICDevice | VMPCIDevice | VMRAWDevice | VMDiskDevice | VMUSBDevice;
  vm?: number;
  order?: number;
}
export interface VMDeviceRemovedEvent {
  id: number;
}
export interface VMDeviceUpdate {
  attributes?: {
    [k: string]: unknown;
  };
  vm?: number;
  order?: number | null;
}
export interface VMEntry {
  command_line_args?: string;
  cpu_mode?: "CUSTOM" | "HOST-MODEL" | "HOST-PASSTHROUGH";
  cpu_model?: string | null;
  name: string;
  description?: string;
  vcpus?: number;
  cores?: number;
  threads?: number;
  cpuset?: string | null;
  nodeset?: string | null;
  enable_cpu_topology_extension?: boolean;
  pin_vcpus?: boolean;
  suspend_on_snapshot?: boolean;
  trusted_platform_module?: boolean;
  memory: number;
  min_memory?: number | null;
  hyperv_enlightenments?: boolean;
  bootloader?: Bootloader;
  bootloader_ovmf?: string;
  autostart?: boolean;
  hide_from_msr?: boolean;
  ensure_display_device?: boolean;
  time?: Time;
  shutdown_timeout?: number;
  arch_type?: string | null;
  machine_type?: string | null;
  uuid?: string | null;
  devices: VMDeviceEntry[];
  display_available: boolean;
  id: number;
  status: VMStatus;
  enable_secure_boot?: boolean;
}
export interface VMStatus {
  state: string;
  pid: number | null;
  domain_state: string;
}
export interface VMFlagsResult {
  intel_vmx: boolean;
  unrestricted_guest: boolean;
  amd_rvi: boolean;
  amd_asids: boolean;
}
export interface VMGetDisplayWebUriResult {
  error: string | null;
  uri: string | null;
}
export interface VMGetVmemoryInUseResult {
  RNP: number;
  PRD: number;
  RPRD: number;
}
export interface VMGetVmMemoryInfoResult {
  minimum_memory_requested: number | null;
  total_memory_requested: number;
  overcommit_required: boolean;
  memory_req_fulfilled_after_overcommit: boolean;
  arc_to_shrink: number | null;
  current_arc_max: number;
  arc_min: number;
  arc_max_after_shrink: number;
  actual_vm_requested_memory: number;
}
export interface VMPortWizardResult {
  port: number;
  web: number;
}
export interface VMQueryResultItem {
  command_line_args?: string;
  cpu_mode?: "CUSTOM" | "HOST-MODEL" | "HOST-PASSTHROUGH";
  cpu_model?: string | null;
  name?: string;
  description?: string;
  vcpus?: number;
  cores?: number;
  threads?: number;
  cpuset?: string | null;
  nodeset?: string | null;
  enable_cpu_topology_extension?: boolean;
  pin_vcpus?: boolean;
  suspend_on_snapshot?: boolean;
  trusted_platform_module?: boolean;
  memory?: number;
  min_memory?: number | null;
  hyperv_enlightenments?: boolean;
  bootloader?: Bootloader;
  bootloader_ovmf?: string;
  autostart?: boolean;
  hide_from_msr?: boolean;
  ensure_display_device?: boolean;
  time?: Time;
  shutdown_timeout?: number;
  arch_type?: string | null;
  machine_type?: string | null;
  uuid?: string | null;
  devices?: VMDeviceEntry[];
  display_available?: boolean;
  id?: number;
  status?: VMStatus;
  enable_secure_boot?: boolean;
}
export interface VMRemovedEvent {
  id: number;
}
export interface VMStartOptions {
  overcommit?: boolean;
}
export interface VMStopOptions {
  force?: boolean;
  force_after_timeout?: boolean;
}
export interface VMUpdate {
  command_line_args?: string;
  cpu_mode?: "CUSTOM" | "HOST-MODEL" | "HOST-PASSTHROUGH";
  cpu_model?: string | null;
  name?: string;
  description?: string;
  vcpus?: number;
  cores?: number;
  threads?: number;
  cpuset?: string | null;
  nodeset?: string | null;
  enable_cpu_topology_extension?: boolean;
  pin_vcpus?: boolean;
  suspend_on_snapshot?: boolean;
  trusted_platform_module?: boolean;
  memory?: number;
  min_memory?: number | null;
  hyperv_enlightenments?: boolean;
  bootloader?: Bootloader;
  autostart?: boolean;
  hide_from_msr?: boolean;
  ensure_display_device?: boolean;
  time?: Time;
  shutdown_timeout?: number;
  arch_type?: string | null;
  machine_type?: string | null;
  uuid?: string | null;
}
export interface VMVirtualizationDetailsResult {
  supported: boolean;
  error: string | null;
}
export interface VMWareAddedEvent {
  id: number;
  fields: VMWareEntryInput;
}
export interface VMWareEntryInput {
  id: number;
  datastore: string;
  filesystem: string;
  hostname: string;
  username: string;
  password: string;
  state: VMWareEntryState;
}
export interface VMWareEntryState {
  state?: VMWareEntryStateStateInput;
  error?: string;
  datetime?: {$date: number};
}
export interface VMWareChangedEvent {
  id: number;
  fields: VMWareEntryInput;
}
export interface VMWareCreate {
  datastore: string;
  filesystem: string;
  hostname: string;
  username: string;
  password: string;
}
export interface VMWareEntry {
  id: number;
  datastore: string;
  filesystem: string;
  hostname: string;
  username: string;
  password: string;
  state: {
    [k: string]: unknown;
  };
}
export interface VMWareGetDatastoresArgs {
  hostname: string;
  username: string;
  password: string;
}
export interface VMWareMatchDatastoresWithDatasetsArgs {
  hostname: string;
  username: string;
  password: string;
}
export interface VMWareMatchDatastoresWithDatasetsResult {
  datastores: VMWareMatchDatastoresWithDatasetsResultDatastore[];
  filesystems: VMWareMatchDatastoresWithDatasetsResultFilesystem[];
}
export interface VMWareMatchDatastoresWithDatasetsResultDatastore {
  name: string;
  description: string;
  filesystems: string[];
}
export interface VMWareMatchDatastoresWithDatasetsResultFilesystem {
  type: VMWareMatchDatastoresWithDatasetsResultFilesystemType;
  name: string;
  description: string;
}
export interface VMWareQueryResultItem {
  id?: number;
  datastore?: string;
  filesystem?: string;
  hostname?: string;
  username?: string;
  password?: string;
  state?: {
    [k: string]: unknown;
  };
}
export interface VMWareRemovedEvent {
  id: number;
}
export interface VMWareUpdate {
  datastore?: string;
  filesystem?: string;
  hostname?: string;
  username?: string;
  password?: string;
}
export interface ZFSPropertiesEntry {
  aclinherit?: PropertyValue;
  aclmode?: PropertyValue;
  acltype?: PropertyValue;
  atime?: PropertyValue;
  canmount?: PropertyValue;
  casesensitivity?: PropertyValue;
  defaultgroupobjquota?: PropertyValue;
  defaultgroupquota?: PropertyValue;
  defaultprojectobjquota?: PropertyValue;
  defaultprojectquota?: PropertyValue;
  defaultuserobjquota?: PropertyValue;
  defaultuserquota?: PropertyValue;
  devices?: PropertyValue;
  direct?: PropertyValue;
  dnodesize?: PropertyValue;
  exec?: PropertyValue;
  filesystem_count?: PropertyValue;
  filesystem_limit?: PropertyValue;
  longname?: PropertyValue;
  mounted?: PropertyValue;
  mountpoint?: PropertyValue;
  nbmand?: PropertyValue;
  normalization?: PropertyValue;
  overlay?: PropertyValue;
  quota?: PropertyValue;
  recordsize?: PropertyValue;
  refquota?: PropertyValue;
  refreservation?: PropertyValue;
  relatime?: PropertyValue;
  setuid?: PropertyValue;
  sharenfs?: PropertyValue;
  sharesmb?: PropertyValue;
  snapdir?: PropertyValue;
  special_small_blocks?: PropertyValue;
  utf8only?: PropertyValue;
  version?: PropertyValue;
  volmode?: PropertyValue;
  vscan?: PropertyValue;
  xattr?: PropertyValue;
  zoned?: PropertyValue;
  available?: PropertyValue;
  checksum?: PropertyValue;
  compression?: PropertyValue;
  compressratio?: PropertyValue;
  context?: PropertyValue;
  copies?: PropertyValue;
  createtxg?: PropertyValue;
  creation?: PropertyValue;
  dedup?: PropertyValue;
  defcontext?: PropertyValue;
  encryption?: PropertyValue;
  encryptionroot?: PropertyValue;
  fscontext?: PropertyValue;
  guid?: PropertyValue;
  keyformat?: PropertyValue;
  keylocation?: PropertyValue;
  keystatus?: PropertyValue;
  logbias?: PropertyValue;
  logicalreferenced?: PropertyValue;
  logicalused?: PropertyValue;
  mlslabel?: PropertyValue;
  objsetid?: PropertyValue;
  origin?: PropertyValue;
  pbkdf2iters?: PropertyValue;
  prefetch?: PropertyValue;
  primarycache?: PropertyValue;
  readonly?: PropertyValue;
  receive_resume_token?: PropertyValue;
  redact_snaps?: PropertyValue;
  redundant_metadata?: PropertyValue;
  refcompressratio?: PropertyValue;
  referenced?: PropertyValue;
  reservation?: PropertyValue;
  rootcontext?: PropertyValue;
  secondarycache?: PropertyValue;
  snapdev?: PropertyValue;
  snapshot_count?: PropertyValue;
  snapshot_limit?: PropertyValue;
  snapshots_changed?: PropertyValue;
  sync?: PropertyValue;
  type?: PropertyValue | null;
  used?: PropertyValue;
  usedbychildren?: PropertyValue;
  usedbydataset?: PropertyValue;
  usedbyrefreservation?: PropertyValue;
  usedbysnapshots?: PropertyValue;
  written?: PropertyValue;
  volblocksize?: PropertyValue;
  volsize?: PropertyValue;
  volthreading?: PropertyValue;
}
export interface ZFSResourceEntry {
  createtxg: number;
  guid: number;
  name: string;
  pool: string;
  properties: ZFSPropertiesEntry;
  type: "FILESYSTEM" | "VOLUME";
  user_properties: {
    [k: string]: string;
  } | null;
  children: unknown[] | null;
}
export interface ZFSResourceQuery {
  paths?: string[];
  properties?: string[] | null;
  get_user_properties?: boolean;
  get_source?: boolean;
  nest_results?: boolean;
  get_children?: boolean;
}

/* ─────────────────────────────────────────────────────────────────────────────
 * pool.dataset.encryption_algorithm_choices — HAND-MAINTAINED, as virt.* is.
 *
 * No dump describes this method, in any version: it is absent from the
 * 20260814 dump the previous tree was built from as well as from this one.
 * It survived until now only because v25.10 was frozen and never regenerated.
 *
 * v26 removes it, declared in `hand-removed.json`, and the generator asserts
 * that a hand-declared removal names something the previous version really
 * had — so dropping it here fails the build at v26 rather than silently
 * shrinking the surface.
 * ───────────────────────────────────────────────────────────────────────────*/

export interface PoolDatasetEncryptionAlgorithmChoicesResult {
  "AES-128-CCM": "AES-128-CCM";
  "AES-192-CCM": "AES-192-CCM";
  "AES-256-CCM": "AES-256-CCM";
  "AES-128-GCM": "AES-128-GCM";
  "AES-192-GCM": "AES-192-GCM";
  "AES-256-GCM": "AES-256-GCM";
}

/* ─────────────────────────────────────────────────────────────────────────────
 * virt.* — HAND-MAINTAINED, not produced by the generator.
 *
 * TrueNAS 25.10 shipped a `virt.*` namespace backed by Incus. It was removed
 * from middleware in b9c330ee94 (NAS-137115), and that commit deleted the model
 * files from every historical version directory as well as from master — so no
 * dump taken today describes it, and no regeneration can restore it. The API
 * itself is unchanged: 25.10 is released and frozen.
 *
 * Transcribed from `api/v25_10_5/virt_{global,instance,volume,device}.py` at tag
 * TS-25.10.5, where the four model files are blob-identical across v25_10_0
 * through v25_10_5 — hence declared once here, at the chain root, and inherited
 * by the later patch versions like any unchanged generated type.
 *
 * Do not regenerate this directory. What keeps `yarn generate:api` off this
 * block is the FROZEN marker in the header at the top of the file — remove it
 * and everything below is deleted. This claimed instead that generation was
 * pinned to v26.0.0 and upward; it never has been (`--min-version v25.10.0`),
 * and unfreezing to regenerate did delete this block, which is why it had to be
 * restored by hand.
 * ───────────────────────────────────────────────────────────────────────────*/

export interface VirtGlobalEntry {
  id: number;
  pool: string | null;
  dataset: string | null;
  storage_pools: string[] | null;
  bridge: string | null;
  v4_network: string | null;
  v6_network: string | null;
  state: 'INITIALIZING' | 'INITIALIZED' | 'NO_POOL' | 'ERROR' | 'LOCKED' | null;
}

export interface VirtGlobalUpdate {
  pool?: string | null;
  bridge?: string | null;
  storage_pools?: string[] | null;
  v4_network?: string | null;
  v6_network?: string | null;
}

export interface VirtGlobalNetwork {
  type: 'BRIDGE';
  managed: boolean;
  ipv4_address: string;
  ipv4_nat: boolean;
  ipv6_address: string;
  ipv6_nat: boolean;
}

export interface VirtInstanceAlias {
  type: 'INET' | 'INET6';
  address: string;
  netmask: number | null;
}

export interface VirtInstanceImage {
  architecture: string | null;
  description: string | null;
  os: string | null;
  release: string | null;
  serial: string | null;
  type: string | null;
  variant: string | null;
  secureboot: boolean | null;
}

export interface VirtInstanceIdmapEntry {
  hostid: number;
  maprange: number;
  nsid: number;
}

export interface VirtInstanceUserNsIdmap {
  uid: VirtInstanceIdmapEntry | null;
  gid: VirtInstanceIdmapEntry | null;
}

export interface VirtInstanceEntry {
  id: string;
  name: string;
  type: 'CONTAINER' | 'VM';
  status:
    | 'RUNNING' | 'STOPPED' | 'UNKNOWN' | 'ERROR' | 'FROZEN'
    | 'STARTING' | 'STOPPING' | 'FREEZING' | 'THAWED' | 'ABORTING';
  cpu: string | null;
  memory: number | null;
  autostart: boolean;
  environment: Record<string, string>;
  aliases: VirtInstanceAlias[];
  image: VirtInstanceImage;
  userns_idmap: VirtInstanceUserNsIdmap | null;
  raw: Record<string, unknown> | null;
  vnc_enabled: boolean;
  vnc_port: number | null;
  vnc_password: string | null;
  secure_boot: boolean | null;
  privileged_mode: boolean | null;
  root_disk_size: number | null;
  root_disk_io_bus: 'NVME' | 'VIRTIO-BLK' | 'VIRTIO-SCSI' | null;
  storage_pool: string;
}

export type VirtInstanceQueryResultItem = Record<string, unknown>;

export interface VirtVolumeEntry {
  id: string;
  name: string;
  storage_pool: string;
  content_type: string;
  created_at: string;
  type: string;
  config: Record<string, unknown>;
  used_by: string[];
}

export type VirtVolumeQueryResultItem = Record<string, unknown>;

export interface VirtDeviceBase {
  name?: string | null;
  description?: string | null;
  readonly?: boolean;
}

export interface VirtDeviceDisk extends VirtDeviceBase {
  dev_type: 'DISK';
  source?: string | null;
  destination?: string | null;
  boot_priority?: number | null;
  io_bus?: 'NVME' | 'VIRTIO-BLK' | 'VIRTIO-SCSI' | null;
  storage_pool?: string | null;
}

export interface VirtDeviceGpu extends VirtDeviceBase {
  dev_type: 'GPU';
  gpu_type: 'PHYSICAL' | 'MDEV' | 'MIG' | 'SRIOV';
  id?: string | null;
  gid?: number | null;
  uid?: number | null;
  mode?: string | null;
  mdev?: string | null;
  mig_uuid?: string | null;
  pci?: string | null;
  productid?: string | null;
  vendorid?: string | null;
}

export interface VirtDeviceProxy extends VirtDeviceBase {
  dev_type: 'PROXY';
  source_proto: 'UDP' | 'TCP';
  source_port: number;
  dest_proto: 'UDP' | 'TCP';
  dest_port: number;
}

export interface VirtDeviceTpm extends VirtDeviceBase {
  dev_type: 'TPM';
  path?: string | null;
  pathrm?: string | null;
}

export interface VirtDeviceUsb extends VirtDeviceBase {
  dev_type: 'USB';
  bus?: number | null;
  dev?: number | null;
  product_id?: string | null;
  vendor_id?: string | null;
}

export interface VirtDeviceNic extends VirtDeviceBase {
  dev_type: 'NIC';
  network?: string | null;
  nic_type?: 'BRIDGED' | 'MACVLAN' | null;
  parent?: string | null;
  mac?: string | null;
}

export interface VirtDevicePci extends VirtDeviceBase {
  dev_type: 'PCI';
  address: string;
}

export interface VirtDeviceCdrom extends VirtDeviceBase {
  dev_type: 'CDROM';
  source: string;
  boot_priority?: number | null;
}

/** Discriminated on `dev_type`, as middleware declares it. */
export type VirtDeviceType =
  | VirtDeviceDisk
  | VirtDeviceGpu
  | VirtDeviceProxy
  | VirtDeviceTpm
  | VirtDeviceUsb
  | VirtDeviceNic
  | VirtDevicePci
  | VirtDeviceCdrom;

export interface VirtInstanceCreate {
  name: string;
  image: string;
  source_type?: 'IMAGE';
  root_disk_size?: number;
  root_disk_io_bus?: 'NVME' | 'VIRTIO-BLK' | 'VIRTIO-SCSI';
  remote?: 'LINUX_CONTAINERS';
  instance_type?: 'CONTAINER';
  autostart?: boolean | null;
  privileged_mode?: boolean;
  storage_pool?: string | null;
  environment?: Record<string, string> | null;
  cpu?: string | null;
  devices?: VirtDeviceType[] | null;
  memory?: number | null;
}

export interface VirtInstanceUpdate {
  environment?: Record<string, string> | null;
  autostart?: boolean | null;
  cpu?: string | null;
  memory?: number | null;
  vnc_port?: number | null;
  enable_vnc?: boolean;
  vnc_password?: string | null;
  secure_boot?: boolean;
  root_disk_size?: number | null;
  /** `null` keeps the current setting. */
  root_disk_io_bus?: 'NVME' | 'VIRTIO-BLK' | 'VIRTIO-SCSI' | null;
  image_os?: string | null;
  privileged_mode?: boolean;
}

/** Middleware rejects `force: false` with `timeout: -1`. */
export interface VirtInstanceStopOptions {
  timeout?: number;
  force?: boolean;
}

export interface VirtInstanceImageChoice {
  label: string;
  os: string;
  release: string;
  archs: string[];
  variant: string;
  instance_types: ('CONTAINER' | 'VM')[];
  secureboot: boolean | null;
}

export interface VirtVolumeCreate {
  name: string;
  content_type?: 'BLOCK';
  size?: number;
  storage_pool?: string | null;
}

export interface VirtVolumeUpdate {
  size?: number;
}

export interface VirtVolumeImportIso {
  name: string;
  iso_location?: string | null;
  upload_iso?: boolean;
  storage_pool?: string | null;
}

export interface VirtVolumeImportZvolItem {
  virt_volume_name: string;
  zvol_path: string;
}

export interface VirtVolumeImportZvol {
  to_import: VirtVolumeImportZvolItem[];
  clone?: boolean;
}

export interface VirtDeviceUsbChoice {
  vendor_id: string;
  product_id: string;
  bus: number;
  dev: number;
  product: string | null;
  manufacturer: string | null;
}

export interface VirtDeviceGpuChoice {
  bus: string;
  slot: string;
  description: string;
  vendor: string | null;
  pci: string;
}

export interface VirtDeviceImportDiskImage {
  diskimg: string;
  zvol: string;
}

export interface VirtDeviceExportDiskImage {
  /** `NonEmptyString` upstream; the service lowercases it and accepts
   *  qcow2, qed, raw, vdi, vpc, vmdk. Not narrowed here, because narrowing to
   *  the uppercase spellings would reject the lowercase ones the API takes. */
  format: string;
  directory: string;
  zvol: string;
}

export interface VirtInstanceAddedEvent {
  id: string;
  fields: VirtInstanceEntry;
}

export interface VirtInstanceChangedEvent {
  id: string;
  fields: VirtInstanceEntry;
}

export interface VirtInstanceRemovedEvent {
  id: string;
}

export interface VirtInstancesMetricsEventSourceArgs {
  /** Seconds between metrics updates. Middleware rejects anything below 2. */
  interval?: number;
}

export interface VirtInstancesMetricsEventSourceEvent {
  result: Record<string, unknown>;
}
