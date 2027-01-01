#!/usr/bin/perl
# Baut aus index.html und sprachen.js im Paket je eine fertige Seite pro Sprache (/fr/ /it/ /en/ /sv/), dazu sitemap.xml, robots.txt und _headers.
# So findet Google jede Sprache einzeln. Aufruf durch cloudflare-paket.sh: perl sprachseiten.pl PAKETORDNER
use strict; use warnings; use utf8; use open qw(:std :encoding(UTF-8));
my $z=shift or die "Ordner fehlt\n"; my $U='https://greenape.app/'; my @S=qw(de fr it en sv); my %pfad=map{$_=>$_ eq 'de'?'':"$_/"}@S;
sub lies{open my $f,'<',$_[0] or die "$_[0]: $!";local $/;<$f>} sub schreib{open my $f,'>',$_[0] or die "$_[0]: $!";print $f $_[1]}
my $js=lies("$z/sprachen.js"); my $q=qr/"((?:[^"\\]|\\.)*)"/; my @T; while($js=~/\[$q,$q,$q,$q,$q\]/g){my @r=($1,$2,$3,$4,$5);s/\\"/"/g for @r;push @T,\@r}
@T>100 or die "sprachen.js nicht lesbar\n";
my %de=map{$_->[0]=>$_}@T;
# Führt eine Übersetzung auf zwei verschiedene deutsche Texte zurück, würde das Umschalten falsch
for my $i(1..4){my %da;for my $r(@T){my $k=$r->[$i];for my $a(grep{defined}$da{$k},$de{$k}){warn "Achtung $S[$i]: «$k» ist doppelt ($a->[0] / $r->[0])\n" if join('|',@$a)ne join('|',@$r)}$da{$k}=$r}}
my $h=lies("$z/index.html"); $h=~s{(["'`(])bilder/}{$1/bilder/}g; $h=~s{src="sprachen\.js"}{src="/sprachen.js"};
my $alt=join '',map{"<link rel=\"alternate\" hreflang=\"$_\" href=\"$U$pfad{$_}\">\n"}@S; $alt.="<link rel=\"alternate\" hreflang=\"x-default\" href=\"$U\">\n";
my %fehlt;
for my $i(0..4){my $s=$S[$i];my $t=$h;
 my $ue=sub{my($k)=@_;return $k if !$i;my $r=$de{$k};if(!$r){$fehlt{$k}=1 if $k=~/[a-zäöü]{3}/i;return $k}$r->[$i]};
 my($titel)=$t=~m{<title>(.*?)</title>};my($be)=$t=~m{<meta name="description" content="([^"]*)"};
 $t=~s{(<title>).*?(</title>)}{$1.$ue->($titel).$2}e; $t=~s{((?:name="description"|property="og:title"|property="og:description") content=")([^"]*)}{$1.$ue->($2)}ge;
 $t=~s{(property="og:url" content=")[^"]*}{$1$U$pfad{$s}};
 my $lang=$s=~/en|sv/?$s:"$s-CH"; $t=~s{<html lang="[^"]*"}{<html lang="$lang" data-p="$s"};
 my $ld='{"@context":"https://schema.org","@type":"WebApplication","name":"greenape","alternateName":"greenape.app","url":"'.$U.$pfad{$s}.'","description":"'.$ue->($be).'","applicationCategory":"SportsApplication","operatingSystem":"Web, Android, iOS","inLanguage":"de","image":"'.$U.'bilder/see.jpg","offers":{"@type":"Offer","price":"0","priceCurrency":"CHF"}}';
 $t=~s{</head>}{<link rel="canonical" href="$U$pfad{$s}">\n$alt<script type="application/ld+json">$ld</script>\n</head>};
 if($i){my($kopf,$rumpf)=$t=~m{^(.*?<body[^>]*>|.*?</head>)(.*)$}s;my($vor,$code)=$rumpf=~m{^(.*?)(<script src="/sprachen\.js">.*)$}s or die "index.html anders aufgebaut\n";
  # Texte in .nt, .spr und .logo bleiben, wie im Browser
  $vor=~s{((?:^|>)\s*)([^<>]*?\S)(\s*(?=<))}{my($a,$b,$c)=($1,$2,$3);$a.($b eq "greenape.app"?$b:$ue->($b)).$c}ge;
  $vor=~s{\b((?:alt|aria-label)=")([^"]+)}{$1.$ue->($2)}ge; $t=$kopf.$vor.$code;mkdir "$z/$s"}
 schreib("$z/$pfad{$s}index.html",$t)}
my @TH=map{m{([^/]+)/index.html$}?$1:()}grep{lies($_)=~/<html[^>]*data-thema/}glob("'$z'/*/index.html"); # Themenseiten, nur Deutsch
my %ok=map{$_=>1}('© swisstopo','Schleppfischen','Lauftiefe berechnen','Fischer-App','Luki','Mäthe','Tim','Deutsch','Français','Italiano','English','Svenska');
my @f=grep{!$ok{$_}}sort keys %fehlt; print "Ohne Übersetzung: $_\n" for @f;
schreib("$z/sitemap.xml",qq{<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n}.join('',map{"<url><loc>$U$pfad{$_}</loc></url>\n"}@S).join('',map{"<url><loc>$U$_/</loc></url>\n"}@TH)."</urlset>\n");
schreib("$z/robots.txt","User-agent: *\nAllow: /\nSitemap: ${U}sitemap.xml\n");
# Gefunden werden soll die Website, nicht die App selber und nicht die Testadresse von Cloudflare
schreib("$z/_headers","/start/*\n  X-Robots-Tag: noindex\nhttps://:project.pages.dev/*\n  X-Robots-Tag: noindex\nhttps://:version.:project.pages.dev/*\n  X-Robots-Tag: noindex\n");
print "Sprachseiten: ".@T." Texte, 5 Seiten, ".@TH." Themenseiten\n";
