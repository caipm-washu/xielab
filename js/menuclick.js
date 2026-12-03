/**
 * Created by danni on 1/10/18.
 */
$(document).ready(function(){
    $("nav a, a.morepub, a.moreabout, a.moresoftware").click(function(event){
        $('.navbar-collapse').collapse('hide');
        var $section = $('#' + $(this).data('section'));
        console.log($(this).data('section'));
        if(!$section.is(':visible')){
            $('.content').hide();
            $('body,html').animate({scrollTop: 0}, 1000);
            $section.fadeIn();
        }
        $("nav li").removeClass('currentmenu');
        $(this).parent().addClass('currentmenu');


    });
    $('a.gobackhome').click(function(e){

        $('#homeid').addClass('currentmenu');
        console.log("image home is clicked");
    });
    $('a.morepub').click(function(e){
        $('#publicationsid').addClass('currentmenu');
    });
    $('a.moreabout').click(function(e){
        $('#aboutmeid').addClass('currentmenu');
    });
    $('a.moresoftware').click(function(e){
        $('#softwareid').addClass('currentmenu');
    });
    $(".feature-box a.rlink").click(function(event){
        var project = $(this).data("project");
        var id="#"+project;
        var $section =$('#'+project.substring(0,project.length-1));
        if(!$section.is(':visible')){
            $("nav li").removeClass('currentmenu');
            $('#researchid').addClass('currentmenu');
            $('.content').hide();
            $section.fadeIn();
            $(".projects-list .details").slideUp();
             $(id).closest("li").find(".details").slideToggle();
             switch(id){
                 case "#research1":
                     $('body,html').animate({scrollTop: 400}, 1000);
                     break;
                 case "#research2":
                     $('body,html').animate({scrollTop: 640}, 1000);
                     break;
                 case "#research3":
                     $('body,html').animate({scrollTop: 730}, 1000);
                     break;
                 case "#research4":
                     $('body,html').animate({scrollTop: 800}, 1000);
                     break;
             }
        }

    });

});