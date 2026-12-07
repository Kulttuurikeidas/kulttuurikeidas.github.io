function loadContent(path, target) {
	fetch(path)
	.then(res => res.text())
	.then(text => {
		const oldelem = document.querySelector(target);
		// DOM magic which executes <script>s in loaded html.
		const newelem = document.createRange().createContextualFragment(text)
		oldelem.parentNode.replaceChild(newelem,oldelem);
	})
}

function loadNav(lang) {
	loadContent('/'+lang+'/nav.html', "#nav-target")
}

function loadPage(lang, pageName) {
	const basePath = '/'+lang+'/base.html'
	const contentPath = '/'+lang+'/content/'+pageName+'.html'

	fetch(basePath)
	.then(res => res.text())
	.then(text => {
		document.open('text/html')
		document.write(text)
		window.addEventListener('DOMContentLoaded', () => {
			loadContent(contentPath, "#content-target")
			loadNav(lang)
			document.documentElement.lang=lang
		})
		document.close()
	})
}
