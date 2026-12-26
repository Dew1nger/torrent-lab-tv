  if(typeof module==='object'&&module.exports) module.exports={releaseSummary,rowDetails,seedText,parserConfigured,preparePortable,serverHistory,scopedLabState,resumePoint,continueLabel,playbackServices,releaseSeasons:releaseSeasons,russianAudio:russianAudio,russianFirst:russianFirst,seasonMatch:seasonMatch,labState:labState,savedEpisodeIndex:savedEpisodeIndex,installPlaybackHistory:installPlaybackHistory,historyProfile:historyProfile,localWatchJournal:localWatchJournal,installLocalWatchPanel:installLocalWatchPanel,playbackProgress:playbackProgress,watchedFromTimeline:watchedFromTimeline,serverReady:serverReady,releaseEpisodeRows:releaseEpisodeRows,searchSeriesReleases:searchReleases,episodeQueries:episodeQueries,pickEpisodeFile:pickEpisodeFile,episodeQueue:episodeQueue,nativeEpisodeMap:nativeEpisodeMap,selectSeriesFile:selectSeriesFile,episodeArt:episodeArt,restorePlaybackFocus:restorePlaybackFocus,focusNewCard:focusNewCard,preloadEpisode:preloadEpisode,watchPlaybackReturn:watchPlaybackReturn,cardIdentity:cardIdentity,audioMetadata:audioMetadata,normalize:normalize,infoHash:infoHash,videoFiles:videoFiles,search:search,observe:observe,tags:tags,rank:rank,nativeTorrent:nativeTorrent,registerScreen:registerScreen,officialPoster:officialPoster,installPosterRecovery:installPosterRecovery};
  if(root.Lampa && root.Lampa.Listener && !root.torrentLabTVLoaded) {
    if(!root.torrentLabEarlyInit&&root.Lampa.Timeline&&root.Lampa.Player){
      root.torrentLabEarlyInit=true;
      playbackServices(root.Lampa);
    }
    installPosterRecovery();
    if(root.appready)boot();
    else root.Lampa.Listener.follow('app',function(e){if(e.type==='ready')boot();});
  }
