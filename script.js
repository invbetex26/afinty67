
		$(document).ready(function(){

			// $(document).on("scroll", onScroll);	

			// function onScroll(event){
			// 	 var altu = $("#sticky_navigation_wrapper").height();
			//     var scrollPos = $(document).scrollTop();
			//     $('.submenu a').each(function () {
			//         var currLink = $(this);
			//         var refElement = $(currLink.attr("href"));
			       


			//         if ((refElement.position().top - altu) <= scrollPos && (refElement.position().top - altu) + refElement.height() > scrollPos) {
			//             $('.submenu ul li a').removeClass("active");
			//             currLink.addClass("active");
			//         }
			//         else{
			//             currLink.removeClass("active");
			//         }
			//     });
			// }

		    $('.btnsubmenu').on('click', function(){
		         $('.slidmen').fadeToggle(100);   
		         $('.btnsubmenu').removeClass('fa-times');

		         $('.btnsubmenu').toggleClass('fa-bars');
		         $('.btnsubmenu').addClass('fa-times');


		         $('body').toggleClass('nullscroll');
		         // $('body').css("overflow", "hidden");   
		    });

		    $('.botonmenu').on('click', function(){
		         $('.bgsbmenu').slideToggle(100);   
		         $('.botonmenu').toggleClass('close');
		    });


		    $('.menuprincipal').on('click', function(){
		         $('.boxmenuprin').slideToggle(300);   
		         $('header, .boxmenuprin').toggleClass('over'); 
		         $('.transp').toggleClass('capaencima'); 	
		         $(this).toggleClass('fa-times');
		         // $('body').append( "<span class='capaencima'></span>" ); 
		    });




		    $('.transp').on('click', function(){
		         $('.boxmenuprin').slideUp(300); 
		          $(this).removeClass('capaencima');
		    });



		    $('.opcion-desp').on('click', function(){
		         $('.group-filtros').slideToggle(100);   
		         // $(this).toggleClass('equis');
		    });

		    $('.submenu li a').on('click', function(){
		    	$(this).parent().siblings().children().removeClass("active");	
		    	$(this).addClass("active");

		    	$(".opac").removeClass("oscuro");			
		    	var href = $(this).attr('href');
		    	$(href).siblings().children(".apertrespons").find(".opac").addClass("oscuro");
		    });


			$('.padbox1').on ('click', '.btmra', function(){
					var t = $(this); //btnitem
					var tp = t.next();//box-tag
					var p = t.parent().siblings().find('.apertrespons');//li > box-tag

					t.toggleClass('open');//btnitem
					tp.slideToggle(200);//btnitem
					p.slideUp();
	
			});


			// CLICK FUERA TUERCA 

			$(function(){
			    var dropmenu = $(".boxoption").css({display:'none'});
			    $("*").click(function(evento) { 
			        if(!$(evento.target).is(".tuercbtn")) dropmenu.slideUp();
			    });
			    $(".tuercbtn").click(function(e){
			        dropmenu.slideToggle("fast");
			        e.stopPropagation();
			    });
			});


			
		});




		$(document).scroll(function() {
		  if ($(document).scrollTop() == 0) {
		    	$(".opac").removeClass("oscuro");
		    	$(".submenu li a").removeClass("active");
		  } 
		  else {
		  }
		});



