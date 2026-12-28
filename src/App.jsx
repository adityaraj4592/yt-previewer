import { useState } from 'react'
import { DUMMY_VIDEOS } from './dummyVideos'

function formatTitle(text, device) {
  const clean = text.trim() || 'Untitled Video'
  if (device === 'mobile' && clean.length > 56) {
    return clean.slice(0, 56).trimEnd() + '...'
  }
  if (device === 'tablet' && clean.length > 68) {
    return clean.slice(0, 68).trimEnd() + '...'
  }
  return clean
}

function VideoCard({ video, device, isDark }) {
  const isMobile = device === 'mobile'

  return (
    <div className="w-full">
      <div
        className={`relative aspect-video overflow-hidden ${
          isMobile ? 'rounded-none' : 'rounded-xl'
        } ${isDark ? 'bg-neutral-800' : 'bg-neutral-100'}`}
      >
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className={`w-full h-full flex flex-col items-center justify-center gap-2 ${
              isDark ? 'bg-neutral-800 text-neutral-400' : 'bg-neutral-100 text-neutral-500'
            }`}
          >
            <div className="w-11 h-7 rounded-lg bg-[#FF0000] flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-white fill-current ml-0.5" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <span className="text-xs font-medium">Upload a thumbnail</span>
          </div>
        )}
        {video.duration && (
          <span className="absolute bottom-1.5 right-1.5 bg-black/85 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded">
            {video.duration}
          </span>
        )}
      </div>

      <div className={`flex gap-2.5 ${isMobile ? 'p-3' : 'mt-2.5'}`}>
        {video.avatarImage ? (
          <img
            src={video.avatarImage}
            alt={video.channel}
            className="w-8 h-8 rounded-full object-cover shrink-0 border border-black/10"
          />
        ) : (
          <div
            style={{ backgroundColor: video.avatarColor || '#FF0000' }}
            className="w-8 h-8 rounded-full text-white flex items-center justify-center text-xs font-bold shrink-0"
          >
            {video.channel ? video.channel.charAt(0).toUpperCase() : 'C'}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h3
            className={`font-semibold leading-snug line-clamp-2 text-[13px] ${
              isDark ? 'text-white' : 'text-neutral-900'
            }`}
          >
            {formatTitle(video.title, device)}
          </h3>
          <div
            className={`flex items-center gap-1 mt-1 text-[11px] ${
              isDark ? 'text-neutral-400' : 'text-neutral-600'
            }`}
          >
            <span className="truncate">{video.channel || 'Channel Name'}</span>
            {video.verified && (
              <svg className="w-3 h-3 shrink-0 fill-current opacity-80" viewBox="0 0 24 24">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.4-1.4L10 14.2l7.6-7.6L19 8l-9 9z" />
              </svg>
            )}
          </div>
          <p className={`text-[11px] mt-0.5 ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
            {video.views}
          </p>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [thumbnail, setThumbnail] = useState(null)
  const [channelLogo, setChannelLogo] = useState(null)
  const [title, setTitle] = useState('I Tested 50 Viral Thumbnails — Here Is What Actually Gets Clicks')
  const [channel, setChannel] = useState('Creator Lab')
  const [durationMin, setDurationMin] = useState('12')
  const [durationSec, setDurationSec] = useState('48')
  const [viewCount, setViewCount] = useState('148')
  const [viewUnit, setViewUnit] = useState('K')
  const [timeValue, setTimeValue] = useState('2')
  const [timeUnit, setTimeUnit] = useState('hour')
  const [isVerified, setIsVerified] = useState(true)
  const [device, setDevice] = useState('desktop')
  const [viewMode, setViewMode] = useState('feed')
  const [theme, setTheme] = useState('light')
  const [userIndex, setUserIndex] = useState(1)
  const [isDragging, setIsDragging] = useState(false)

  const isDark = theme === 'dark'

  function loadFile(file) {
    if (!file || !file.type.startsWith('image/')) return
    setThumbnail(URL.createObjectURL(file))
  }

  function handleImageUpload(e) {
    loadFile(e.target.files[0])
  }

  function handleLogoUpload(e) {
    const file = e.target.files[0]
    if (!file || !file.type.startsWith('image/')) return
    setChannelLogo(URL.createObjectURL(file))
  }

  function handleDrop(e) {
    e.preventDefault()
    setIsDragging(false)
    loadFile(e.dataTransfer.files[0])
  }

  function handleShuffle() {
    let next = Math.floor(Math.random() * (DUMMY_VIDEOS.length + 1))
    if (next === userIndex) {
      next = (userIndex + 1) % (DUMMY_VIDEOS.length + 1)
    }
    setUserIndex(next)
  }

  function handleReset() {
    setThumbnail(null)
    setChannelLogo(null)
    setTitle('I Tested 50 Viral Thumbnails — Here Is What Actually Gets Clicks')
    setChannel('Creator Lab')
    setDurationMin('12')
    setDurationSec('48')
    setViewCount('148')
    setViewUnit('K')
    setTimeValue('2')
    setTimeUnit('hour')
    setIsVerified(true)
    setUserIndex(1)
  }

  const safeMin = Math.max(0, Number(durationMin) || 0)
  const safeSec = Math.min(59, Math.max(0, Number(durationSec) || 0))
  const formattedDuration = `${safeMin}:${String(safeSec).padStart(2, '0')}`

  const safeViews = viewCount === '' ? '0' : viewCount
  const viewsWord = safeViews === '1' && viewUnit === '' ? 'view' : 'views'
  const viewsText = `${safeViews}${viewUnit} ${viewsWord}`

  const safeTime = Math.max(1, Number(timeValue) || 1)
  const timeWord = safeTime === 1 ? timeUnit : `${timeUnit}s`
  const timeText = `${safeTime} ${timeWord} ago`

  const userVideo = {
    id: 'user-video',
    title,
    channel,
    views: `${viewsText} • ${timeText}`,
    duration: formattedDuration,
    avatarImage: channelLogo,
    avatarColor: '#FF0000',
    verified: isVerified,
    thumbnail,
  }

  const feedVideos = [...DUMMY_VIDEOS]
  feedVideos.splice(userIndex, 0, userVideo)

  const charPercent = Math.min((title.length / 100) * 100, 100)
  const isTooLong = title.length > 56

  return (
    <div className="min-h-screen bg-[#F6F6F7] text-neutral-900">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-7 rounded-lg bg-[#FF0000] flex items-center justify-center shadow-[0_2px_10px_rgba(255,0,0,0.3)]">
              <svg className="w-4 h-4 text-white fill-current ml-0.5" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight">ThumbCheck</span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-red-50 text-[#FF0000] border border-red-200 px-1.5 py-0.5 rounded">
                  Studio
                </span>
              </div>
              <p className="text-[11px] text-neutral-500">
                Real-time YouTube Thumbnail & Title Previewer
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center bg-neutral-100 p-1 rounded-xl border border-neutral-200/80">
            {[
              { id: 'desktop', label: 'Desktop' },
              { id: 'tablet', label: 'Tablet' },
              { id: 'mobile', label: 'Mobile' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setDevice(item.id)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  device === item.id
                    ? 'bg-white text-[#FF0000] shadow-sm'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className="text-xs font-semibold border border-neutral-200 bg-white hover:border-neutral-300 px-3 py-2 rounded-xl transition-colors cursor-pointer"
            >
              {isDark ? 'Light Feed' : 'Dark Feed'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-semibold text-neutral-600 hover:text-[#FF0000] border border-neutral-200 hover:border-red-200 bg-white px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-2xl border border-neutral-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold tracking-tight">Upload & Edit</h2>
              <span className="text-[11px] font-medium text-neutral-400">16:9 Ratio</span>
            </div>

            <label
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-all cursor-pointer overflow-hidden h-40 ${
                isDragging
                  ? 'border-[#FF0000] bg-red-50/60 scale-[1.01]'
                  : 'border-neutral-200 bg-neutral-50/80 hover:border-[#FF0000]/60 hover:bg-red-50/20'
              }`}
            >
              {thumbnail ? (
                <>
                  <img
                    src={thumbnail}
                    alt="Uploaded thumbnail"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-semibold text-white bg-[#FF0000] px-4 py-2 rounded-full shadow-lg">
                      Change Thumbnail
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center text-center px-4">
                  <div className="w-11 h-11 rounded-2xl bg-white border border-neutral-200 shadow-xs text-[#FF0000] flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-neutral-800">
                    Drop thumbnail or click to browse
                  </span>
                  <span className="text-xs text-neutral-500 mt-1">
                    PNG, JPG, WebP • 1280 × 720 recommended
                  </span>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-neutral-700">Video Title</label>
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                    isTooLong
                      ? 'bg-red-50 text-[#FF0000]'
                      : 'bg-neutral-100 text-neutral-600'
                  }`}
                >
                  {title.length} / 100
                </span>
              </div>
              <textarea
                rows="3"
                maxLength={100}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Type your video hook..."
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50/60 px-3.5 py-2.5 text-sm text-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF0000]/15 focus:border-[#FF0000] transition-all resize-none"
              />
              <div className="mt-2">
                <div className="h-1.5 w-full bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      isTooLong ? 'bg-[#FF0000]' : 'bg-neutral-900'
                    }`}
                    style={{ width: `${charPercent}%` }}
                  />
                </div>
                <p className={`text-[11px] mt-1.5 ${isTooLong ? 'text-[#FF0000] font-medium' : 'text-neutral-500'}`}>
                  {isTooLong
                    ? 'Over 56 chars — Mobile view will cut off the end with "..."'
                    : 'Safe length — full title stays readable on Mobile.'}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                Channel Name
              </label>
              <input
                type="text"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50/60 px-3.5 py-2 text-sm text-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF0000]/15 focus:border-[#FF0000] transition-all"
              />
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  Video Length
                </label>
                <div className="flex items-center rounded-xl border border-neutral-200 bg-neutral-50/60 overflow-hidden focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FF0000]/15 focus-within:border-[#FF0000] transition-all">
                  <input
                    type="number"
                    min="0"
                    max="599"
                    value={durationMin}
                    onChange={(e) => setDurationMin(e.target.value)}
                    placeholder="12"
                    className="w-full bg-transparent px-3 py-2 text-sm text-neutral-900 text-center focus:outline-none"
                  />
                  <span className="text-xs font-bold text-neutral-400 select-none">:</span>
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={durationSec}
                    onChange={(e) => setDurationSec(e.target.value)}
                    placeholder="48"
                    className="w-full bg-transparent px-3 py-2 text-sm text-neutral-900 text-center focus:outline-none"
                  />
                  <span className="px-3 py-2 text-xs font-medium text-neutral-500 bg-neutral-100 border-l border-neutral-200 select-none">
                    min:sec
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  Views
                </label>
                <div className="flex items-center rounded-xl border border-neutral-200 bg-neutral-50/60 overflow-hidden focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FF0000]/15 focus-within:border-[#FF0000] transition-all">
                  <input
                    type="number"
                    min="0"
                    max="999"
                    value={viewCount}
                    onChange={(e) => setViewCount(e.target.value)}
                    className="w-full bg-transparent px-3.5 py-2 text-sm text-neutral-900 focus:outline-none"
                  />
                  <select
                    value={viewUnit}
                    onChange={(e) => setViewUnit(e.target.value)}
                    className="bg-transparent border-l border-neutral-200 px-2.5 py-2 text-xs font-semibold text-neutral-700 focus:outline-none cursor-pointer"
                  >
                    <option value="">Exact</option>
                    <option value="K">K</option>
                    <option value="M">M</option>
                  </select>
                  <span className="px-3 py-2 text-xs font-medium text-neutral-500 bg-neutral-100 border-l border-neutral-200 select-none">
                    views
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  Upload Time
                </label>
                <div className="flex items-center rounded-xl border border-neutral-200 bg-neutral-50/60 overflow-hidden focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FF0000]/15 focus-within:border-[#FF0000] transition-all">
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={timeValue}
                    onChange={(e) => setTimeValue(e.target.value)}
                    className="w-full bg-transparent px-3.5 py-2 text-sm text-neutral-900 focus:outline-none"
                  />
                  <select
                    value={timeUnit}
                    onChange={(e) => setTimeUnit(e.target.value)}
                    className="bg-transparent border-l border-neutral-200 px-2.5 py-2 text-xs font-semibold text-neutral-700 focus:outline-none cursor-pointer"
                  >
                    <option value="second">seconds</option>
                    <option value="minute">minutes</option>
                    <option value="hour">hours</option>
                    <option value="day">days</option>
                    <option value="week">weeks</option>
                    <option value="month">months</option>
                    <option value="year">years</option>
                  </select>
                  <span className="px-3 py-2 text-xs font-medium text-neutral-500 bg-neutral-100 border-l border-neutral-200 select-none">
                    ago
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-neutral-100 gap-3">
              <div className="flex items-center gap-2.5">
                {channelLogo ? (
                  <img
                    src={channelLogo}
                    alt="Channel logo"
                    className="w-9 h-9 rounded-full object-cover border border-neutral-200"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-[#FF0000] text-white flex items-center justify-center text-xs font-bold">
                    {channel ? channel.charAt(0).toUpperCase() : 'C'}
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold text-neutral-800 hover:text-[#FF0000] border border-neutral-200 hover:border-red-200 bg-neutral-50 px-3 py-1.5 rounded-lg cursor-pointer transition-colors">
                    {channelLogo ? 'Change Logo' : 'Upload Logo'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </label>
                  {channelLogo && (
                    <button
                      type="button"
                      onClick={() => setChannelLogo(null)}
                      className="text-[11px] font-medium text-neutral-400 hover:text-neutral-700 cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isVerified}
                  onChange={(e) => setIsVerified(e.target.checked)}
                  className="accent-[#FF0000] w-3.5 h-3.5 cursor-pointer"
                />
                <span className="text-xs font-semibold text-neutral-700">Verified</span>
              </label>
            </div>
          </div>
        </aside>

        <section className="lg:col-span-8 bg-white rounded-2xl border border-neutral-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-neutral-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-neutral-100 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setViewMode('feed')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === 'feed'
                      ? 'bg-white text-[#FF0000] shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Home Feed
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('single')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === 'single'
                      ? 'bg-white text-[#FF0000] shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Single Card
                </button>
              </div>

              {viewMode === 'feed' && (
                <button
                  type="button"
                  onClick={handleShuffle}
                  className="text-xs font-semibold text-neutral-700 hover:text-[#FF0000] border border-neutral-200 hover:border-red-200 bg-white px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  Shuffle Position
                </button>
              )}
            </div>

            <div className="flex md:hidden items-center bg-neutral-100 p-1 rounded-lg">
              {['desktop', 'tablet', 'mobile'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setDevice(item)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold capitalize cursor-pointer ${
                    device === item ? 'bg-white text-[#FF0000] shadow-xs' : 'text-neutral-600'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <span className="text-xs text-neutral-500">
              {device === 'mobile'
                ? 'Mobile • 1 Column'
                : device === 'tablet'
                ? 'Tablet • 2 Columns'
                : 'Desktop • 3 Columns'}
            </span>
          </div>

          <div
            className="p-5 sm:p-8 flex items-center justify-center min-h-[580px]"
            style={{
              backgroundImage: 'radial-gradient(#E2E2E2 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          >
            {device === 'desktop' && (
              <div
                className={`w-full rounded-2xl border shadow-xl overflow-hidden transition-colors ${
                  isDark ? 'bg-[#0F0F0F] border-neutral-800' : 'bg-white border-neutral-200'
                }`}
              >
                <div
                  className={`border-b px-4 py-2.5 flex items-center justify-between gap-3 ${
                    isDark ? 'bg-[#181818] border-neutral-800' : 'bg-neutral-50 border-neutral-200'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                  </div>
                  <div
                    className={`flex-1 max-w-xs border rounded-md px-3 py-1 text-[11px] text-center ${
                      isDark
                        ? 'bg-[#0F0F0F] border-neutral-700 text-neutral-400'
                        : 'bg-white border-neutral-200 text-neutral-400'
                    }`}
                  >
                    youtube.com
                  </div>
                  <div className="w-10"></div>
                </div>

                <div className="p-5">
                  {viewMode === 'single' ? (
                    <div className="max-w-[340px] mx-auto py-4">
                      <VideoCard video={userVideo} device="desktop" isDark={isDark} />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-6">
                      {feedVideos.map((video) => (
                        <VideoCard key={video.id} video={video} device="desktop" isDark={isDark} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {device === 'tablet' && (
              <div className="w-full max-w-[600px] bg-neutral-900 rounded-[28px] p-3 shadow-2xl">
                <div
                  className={`rounded-[20px] overflow-hidden transition-colors ${
                    isDark ? 'bg-[#0F0F0F]' : 'bg-white'
                  }`}
                >
                  <div
                    className={`px-4 py-2.5 border-b flex items-center justify-between ${
                      isDark ? 'border-neutral-800' : 'border-neutral-100'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-4 rounded bg-[#FF0000] flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-white fill-current ml-0.5" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <span className={`text-xs font-bold tracking-tight ${isDark ? 'text-white' : 'text-neutral-900'}`}>
                        YouTube
                      </span>
                    </div>
                    <div
                      className={`w-40 h-6 rounded-full px-3 flex items-center text-[10px] ${
                        isDark ? 'bg-neutral-800 text-neutral-400' : 'bg-neutral-100 text-neutral-400'
                      }`}
                    >
                      Search
                    </div>
                  </div>

                  <div className="p-4 max-h-[520px] overflow-y-auto">
                    {viewMode === 'single' ? (
                      <div className="max-w-[320px] mx-auto py-4">
                        <VideoCard video={userVideo} device="tablet" isDark={isDark} />
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-4">
                        {feedVideos.map((video) => (
                          <VideoCard key={video.id} video={video} device="tablet" isDark={isDark} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {device === 'mobile' && (
              <div className="w-[330px] bg-neutral-900 rounded-[40px] p-2.5 shadow-2xl">
                <div
                  className={`rounded-[32px] overflow-hidden transition-colors ${
                    isDark ? 'bg-[#0F0F0F]' : 'bg-white'
                  }`}
                >
                  <div
                    className={`px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-semibold ${
                      isDark ? 'text-white' : 'text-neutral-900'
                    }`}
                  >
                    <span>9:41</span>
                    <div className="w-20 h-4 bg-black rounded-full"></div>
                    <span className={`w-3 h-2 rounded-xs inline-block ${isDark ? 'bg-white' : 'bg-neutral-900'}`}></span>
                  </div>

                  <div
                    className={`px-4 py-2 border-b flex items-center justify-between ${
                      isDark ? 'border-neutral-800' : 'border-neutral-100'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-4 rounded bg-[#FF0000] flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-white fill-current ml-0.5" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <span className={`text-xs font-bold tracking-tight ${isDark ? 'text-white' : 'text-neutral-900'}`}>
                        YouTube
                      </span>
                    </div>
                    <div className={`w-6 h-6 rounded-full ${isDark ? 'bg-neutral-800' : 'bg-neutral-100'}`}></div>
                  </div>

                  <div className="max-h-[460px] overflow-y-auto divide-y divide-neutral-200/10">
                    {viewMode === 'single' ? (
                      <VideoCard video={userVideo} device="mobile" isDark={isDark} />
                    ) : (
                      feedVideos.map((video) => (
                        <VideoCard key={video.id} video={video} device="mobile" isDark={isDark} />
                      ))
                    )}
                  </div>

                  <div
                    className={`px-6 py-3 border-t flex items-center justify-between text-[10px] ${
                      isDark ? 'border-neutral-800 text-neutral-400' : 'border-neutral-100 text-neutral-500'
                    }`}
                  >
                    <span className="font-semibold text-[#FF0000]">Home</span>
                    <span>Shorts</span>
                    <span>Subs</span>
                    <span>You</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App